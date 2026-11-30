const UPSTREAM_ORIGIN = "https://foroagora.org";
const CANONICAL_ORIGIN = "https://classroom.foroagora.org";

const STATIC_PREFIXES = ["/assets/", "/classrooms/", "/social/", "/practica/"];
const FILE_EXT_RE = /\.[a-z0-9]{1,8}$/i;

function isAssetPath(pathname: string): boolean {
  if (STATIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return true;
  const lastSegment = pathname.split("/").pop() ?? "";
  return FILE_EXT_RE.test(lastSegment);
}

function mapUpstreamPath(pathname: string): string {
  if (pathname === "/") return "/classroom";
  if (pathname === "/auth") return "/auth";
  if (pathname.startsWith("/classroom") || pathname.startsWith("/classes")) return pathname;
  return `/classroom${pathname}`;
}

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;

    if (pathname === "/robots.txt") {
      return new Response("User-agent: *\nAllow: /\nDisallow: /maths\n", {
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "public, max-age=3600",
        },
      });
    }

    if (pathname === "/manifest.webmanifest") {
      const upstreamRes = await fetch(`${UPSTREAM_ORIGIN}/manifest.webmanifest`);
      if (upstreamRes.ok) {
        try {
          const manifest = (await upstreamRes.json()) as Record<string, unknown>;
          manifest.start_url = "/";
          manifest.scope = "/";
          return new Response(JSON.stringify(manifest, null, 2), {
            headers: {
              "content-type": "application/manifest+json; charset=utf-8",
              "cache-control": "public, max-age=3600",
            },
          });
        } catch {
          // Fall through to standard proxy if manifest JSON parsing fails.
        }
      }
    }

    const upstreamPath = isAssetPath(pathname) ? pathname : mapUpstreamPath(pathname);
    const upstreamUrl = `${UPSTREAM_ORIGIN}${upstreamPath}${url.search}`;

    const forwardHeaders = new Headers(request.headers);
    forwardHeaders.delete("host");
    forwardHeaders.delete("cf-connecting-ip");
    forwardHeaders.delete("cf-ipcountry");
    forwardHeaders.delete("cf-ray");
    forwardHeaders.delete("cf-visitor");

    let upstreamRes = await fetch(upstreamUrl, {
      method: request.method,
      headers: forwardHeaders,
      body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
      redirect: "manual",
    });

    if (!isAssetPath(pathname) && upstreamRes.status >= 400) {
      upstreamRes = await fetch(`${UPSTREAM_ORIGIN}/classroom`, {
        method: request.method,
        headers: forwardHeaders,
        redirect: "manual",
      });
    }

    const headers = new Headers(upstreamRes.headers);
    headers.delete("set-cookie");

    const location = headers.get("location");
    if (location) {
      headers.set("location", location.replace(UPSTREAM_ORIGIN, `https://${url.host}`));
    }

    const contentType = headers.get("content-type") ?? "";
    if (!contentType.includes("text/html")) {
      return new Response(upstreamRes.body, {
        status: upstreamRes.status,
        statusText: upstreamRes.statusText,
        headers,
      });
    }

    const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    const canonicalUrl = `${CANONICAL_ORIGIN}${normalizedPath}`;
    if (normalizedPath.startsWith("/maths")) {
      headers.set("x-robots-tag", "noindex, nofollow");
    }

    const transformed = new HTMLRewriter()
      .on('link[rel="canonical"]', {
        element(el) {
          el.setAttribute("href", canonicalUrl);
        },
      })
      .on('meta[property="og:url"]', {
        element(el) {
          el.setAttribute("content", canonicalUrl);
        },
      })
      .transform(
        new Response(upstreamRes.body, {
          status: upstreamRes.status,
          statusText: upstreamRes.statusText,
          headers,
        }),
      );

    return transformed;
  },
};
