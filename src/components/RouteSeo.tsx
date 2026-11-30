import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getClassroomSummary } from "@/content/subjects/registry";
import { getCanonicalOrigin, isClassroomHost, shouldNoindexHost } from "@/lib/classroomHost";

const DEFAULT_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/G8LfEylXs5aTCnVZ1X2TMXDM9jt1/social-images/social-1778181859927-ChatGPT_Image_2_may_2026,_04_29_02_a.m..webp";

type RouteSeoMeta = {
  title: string;
  description: string;
  image?: string;
};

const defaultMeta: RouteSeoMeta = {
  title: "Foro Agora - Educacion financiera en Uruguay",
  description:
    "Clases presenciales gratuitas de analisis fundamental para estudiantes en Uruguay. Sin trading. Sin experiencia previa.",
};

const routeMeta: Record<string, RouteSeoMeta> = {
  "/": defaultMeta,
  "/instituciones": {
    title: "Actividades abiertas - Foro Agora",
    description:
      "Informacion para conversaciones del equipo sobre actividades abiertas, gratuitas y accesibles para cualquier joven.",
  },
  "/propuesta-instituciones": {
    title: "Propuesta de actividad abierta - Foro Agora",
    description:
      "Documento de apoyo para presentar una actividad abierta de educacion financiera, con registro publico y cupos transparentes.",
  },
  "/difundir": {
    title: "Kit de difusion - Foro Agora",
    description:
      "Textos y links listos para compartir Foro Agora con estudiantes, amigos, familias y referentes.",
  },
  "/prensa": {
    title: "Prensa y media kit - Foro Agora",
    description:
      "Informacion oficial, boilerplate, links y pautas para presentar Foro Agora en medios, eventos y alianzas.",
  },
  "/partners": {
    title: "Aliados - Foro Agora",
    description:
      "Canal para organizaciones y aliados que quieren apoyar la difusion o el crecimiento abierto de Foro Agora.",
  },
  "/programa": {
    title: "Programa - Foro Agora",
    description:
      "Plan de estudios gratuito sobre finanzas personales, inversion responsable, mercado uruguayo y analisis fundamental.",
  },
  "/eventos": {
    title: "Eventos - Foro Agora",
    description:
      "Eventos activos de Foro Agora: encuentros presenciales gratuitos sobre educacion financiera y analisis fundamental en Uruguay.",
  },
  "/registro": {
    title: "Inscripciones - Foro Agora",
    description:
      "Inscripcion gratuita para jovenes interesados en aprender educacion financiera y analisis fundamental en Uruguay.",
  },
  "/recursos": {
    title: "Recursos - Foro Agora",
    description:
      "Materiales educativos para aprender finanzas personales, inversion responsable y analisis fundamental.",
  },
  "/maths": {
    title: "Maths - Foro Agora",
    description: "Exercices de mathématiques pour s'entraîner chaque jour.",
  },
  "/classroom": {
    title: "Foro Agora Classrooms — Foro Agora",
    description: "Free, focus-oriented classrooms for exercises, formula flashcards, offline study, and custom MCP AI connections.",
  },
  "/classes": {
    title: "Foro Agora Classrooms — Foro Agora",
    description: "Free, focus-oriented classrooms for exercises, formula flashcards, offline study, and custom MCP AI connections.",
  },
};

const createMeta = (attr: "name" | "property", key: string) => {
  const meta = document.createElement("meta");
  meta.setAttribute(attr, key);
  return meta;
};

const createCanonical = () => {
  const link = document.createElement("link");
  link.setAttribute("rel", "canonical");
  return link;
};

const getHeadElement = (selector: string, create: () => HTMLMetaElement | HTMLLinkElement) => {
  const existing = document.head.querySelector(selector);
  if (existing) return existing;

  const element = create();
  document.head.appendChild(element);
  return element;
};

const setHeadValue = (
  selector: string,
  attrName: "content" | "href",
  value: string,
  create: () => HTMLMetaElement | HTMLLinkElement,
) => {
  getHeadElement(selector, create).setAttribute(attrName, value);
};

const RouteSeo = () => {
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname === "/" ? "/" : location.pathname.replace(/\/$/, "");
    const classroomHost = isClassroomHost();
    const slug = pathname === "/" ? "" : pathname.slice(1).split("/")[0];
    const classroomSummary = classroomHost && slug ? getClassroomSummary(slug) : undefined;
    const meta = classroomHost
      ? pathname === "/"
        ? routeMeta["/classroom"]
        : classroomSummary
          ? { title: `${classroomSummary.name} — Classroom — Foro Agora`, description: classroomSummary.description }
          : routeMeta["/classroom"]
      : routeMeta[pathname] ?? defaultMeta;
    const canonicalUrl = `${getCanonicalOrigin()}${pathname === "/" ? "/" : pathname}`;
    const image = meta.image ?? DEFAULT_IMAGE;

    document.title = pathname.startsWith("/maths") ? "Maths - Foro Agora" : meta.title;

    const robots = getHeadElement('meta[name="robots"]', () => createMeta("name", "robots"));
    if (shouldNoindexHost() || pathname.startsWith("/maths")) robots.setAttribute("content", "noindex, nofollow");
    else robots.setAttribute("content", "index, follow");

    setHeadValue('meta[name="description"]', "content", meta.description, () => createMeta("name", "description"));
    setHeadValue('link[rel="canonical"]', "href", canonicalUrl, createCanonical);
    setHeadValue('meta[property="og:title"]', "content", meta.title, () => createMeta("property", "og:title"));
    setHeadValue('meta[property="og:description"]', "content", meta.description, () =>
      createMeta("property", "og:description"),
    );
    setHeadValue('meta[property="og:url"]', "content", canonicalUrl, () => createMeta("property", "og:url"));
    setHeadValue('meta[property="og:image"]', "content", image, () => createMeta("property", "og:image"));
    setHeadValue('meta[name="twitter:title"]', "content", meta.title, () => createMeta("name", "twitter:title"));
    setHeadValue('meta[name="twitter:description"]', "content", meta.description, () =>
      createMeta("name", "twitter:description"),
    );
    setHeadValue('meta[name="twitter:image"]', "content", image, () => createMeta("name", "twitter:image"));
  }, [location.pathname]);

  return null;
};

export default RouteSeo;
