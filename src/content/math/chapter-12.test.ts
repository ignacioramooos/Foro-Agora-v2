import { describe, expect, it } from "vitest";
import { chapters, dailyPool } from "./index";
import { exerciseUid } from "./numbering";
import { coursDocs, tdDocs } from "./documents";
import { kholleWeeks } from "./kholles";
import { chapters as mcpChapters, FROZEN_REGISTRY } from "../../../mcp-server/src/data";

describe("chapter 12 Drive import", () => {
  const chapter = chapters.find((c) => c.number === 12);

  it("includes all 6 course exercises, 11 examples and 13 TD exercises", () => {
    expect(chapter?.exercises.filter((e) => e.source === "cours")).toHaveLength(6);
    expect(chapter?.exercises.filter((e) => e.source === "exemple")).toHaveLength(11);
    expect(chapter?.exercises.filter((e) => !e.source || e.source === "td")).toHaveLength(13);
    expect(mcpChapters.find((c) => c.number === 12)).toEqual(chapter);
  });

  it("appends numbers without changing existing references", () => {
    expect(exerciseUid("ch11-exemple-18")).toBe(537);
    expect(exerciseUid("ch12-cours-ex1")).toBe(538);
    expect(exerciseUid("ch12-exemple-11")).toBe(567);
    for (const e of chapter?.exercises ?? []) {
      expect(exerciseUid(e.id)).toBe(FROZEN_REGISTRY[e.id]);
    }
    expect(new Set(Object.values(FROZEN_REGISTRY)).size).toBe(567);
  });

  it("keeps course items in PDF order and examples outside daily training", () => {
    expect(chapter?.exercises.slice(8, 17).map((e) => e.id)).toEqual([
      "ch12-cours-ex1", "ch12-cours-ex2", "ch12-cours-ex3", "ch12-cours-ex4",
      "ch12-cours-ex5", "ch12-exemple-9", "ch12-exemple-10", "ch12-cours-ex6", "ch12-exemple-11",
    ]);
    expect(dailyPool("chapitre-12", "2026-12-14")).toHaveLength(19);
  });

  it("links the new originals and the 14 December programme to both chapters", () => {
    expect(coursDocs[12].id).toBe("1iA4TxntJRlqYfieY6KtNytwXmhBSuLqT");
    expect(tdDocs[12].id).toBe("1aTCHnAPdVLAnzgrQqV-inZHGPLN9aHmc");
    expect(kholleWeeks[0].start).toBe("2026-12-14");
    expect(kholleWeeks[0].scope.map((s) => s.chapter)).toEqual([11, 12]);
    expect(kholleWeeks[0].incontournables).toHaveLength(3);
  });
});