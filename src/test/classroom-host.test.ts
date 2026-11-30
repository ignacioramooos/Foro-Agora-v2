import { describe, expect, it } from "vitest";
import {
  getCanonicalOrigin,
  getClassroomBasePath,
  getClassroomHubPath,
  isClassroomHost,
  isLovablePreviewHost,
  shouldNoindexHost,
} from "@/lib/classroomHost";

describe("classroomHost helpers", () => {
  it("recognizes classroom subdomains and leaves main domains unaffected", () => {
    expect(isClassroomHost("classroom.foroagora.org")).toBe(true);
    expect(isClassroomHost("classrooms.foroagora.org")).toBe(true);
    expect(isClassroomHost("CLASSROOM.FOROAGORA.ORG")).toBe(true);
    expect(isClassroomHost("foroagora.org")).toBe(false);
    expect(isClassroomHost("www.foroagora.org")).toBe(false);
    expect(isClassroomHost("foroagora.lovable.app")).toBe(false);
  });

  it("builds host-aware classroom paths without redirects", () => {
    expect(getClassroomHubPath("classroom.foroagora.org")).toBe("/");
    expect(getClassroomBasePath("maths", "classroom.foroagora.org")).toBe("/maths");
    expect(getClassroomBasePath("modele", "classrooms.foroagora.org")).toBe("/modele");

    expect(getClassroomHubPath("foroagora.org")).toBe("/classroom");
    expect(getClassroomBasePath("maths", "foroagora.org")).toBe("/classroom/maths");
    expect(getClassroomBasePath("modele", "foroagora.org")).toBe("/classroom/modele");
  });

  it("canonicalizes classroom subdomains to classroom.foroagora.org", () => {
    expect(getCanonicalOrigin("classroom.foroagora.org")).toBe("https://classroom.foroagora.org");
    expect(getCanonicalOrigin("classrooms.foroagora.org")).toBe("https://classroom.foroagora.org");
    expect(getCanonicalOrigin("foroagora.org")).toBe("https://foroagora.org");
  });

  it("marks lovable preview domains as noindex", () => {
    expect(isLovablePreviewHost("foroagora.lovable.app")).toBe(true);
    expect(isLovablePreviewHost("preview--foroagora.lovableproject.com")).toBe(true);
    expect(shouldNoindexHost("foroagora.lovable.app")).toBe(true);
    expect(shouldNoindexHost("foroagora.org")).toBe(false);
    expect(shouldNoindexHost("classroom.foroagora.org")).toBe(false);
  });
});
