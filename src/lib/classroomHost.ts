export const CLASSROOM_HOSTS = new Set([
  "classroom.foroagora.org",
  "classrooms.foroagora.org",
  "classroom.localhost",
  "classrooms.localhost",
]);

export const MAIN_SITE_ORIGIN = "https://foroagora.org";
export const CLASSROOM_CANONICAL_ORIGIN = "https://classroom.foroagora.org";

export function isClassroomHost(hostname?: string): boolean {
  const host = (
    hostname ?? (typeof window !== "undefined" ? window.location.hostname : "")
  ).toLowerCase();
  return CLASSROOM_HOSTS.has(host);
}

export function isLovablePreviewHost(hostname?: string): boolean {
  const host = (
    hostname ?? (typeof window !== "undefined" ? window.location.hostname : "")
  ).toLowerCase();
  return host.endsWith(".lovable.app") || host.endsWith(".lovableproject.com");
}

export function getClassroomHubPath(hostname?: string): string {
  return isClassroomHost(hostname) ? "/" : "/classroom";
}

export function getClassroomBasePath(slug: string, hostname?: string): string {
  return isClassroomHost(hostname) ? `/${slug}` : `/classroom/${slug}`;
}

export function getCanonicalOrigin(hostname?: string): string {
  return isClassroomHost(hostname) ? CLASSROOM_CANONICAL_ORIGIN : MAIN_SITE_ORIGIN;
}

export function shouldNoindexHost(hostname?: string): boolean {
  return isLovablePreviewHost(hostname);
}
