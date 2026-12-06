import { describe, expect, it } from "vitest";
import { gradeTyping, strokesOf, TYPING_ROUNDS } from "./typing";

describe("typing game", () => {
  it("counts key presses per syllable", () => {
    expect(strokesOf("가")).toBe(2);
    expect(strokesOf("값")).toBe(4);
    expect(strokesOf("꽈")).toBe(4);
    expect(strokesOf("a")).toBe(1);
  });
  it("gives full marks for an exact line", () => {
    const r = gradeTyping("가나다", "가나다", 60000);
    expect(r).toMatchObject({ correct: 3, accuracy: 1, speed: 6, score: 6 });
  });
  it("lowers accuracy for typos and for extra letters", () => {
    expect(gradeTyping("가나다라", "가너다라", 60000).accuracy).toBe(0.75);
    expect(gradeTyping("가나", "가나다라", 60000).accuracy).toBe(0.5);
  });
  it("makes each round longer than the one before", () => {
    const longest = TYPING_ROUNDS.map(r => Math.max(...r.map(s => s.length)));
    const shortest = TYPING_ROUNDS.map(r => Math.min(...r.map(s => s.length)));
    for (let i = 1; i < TYPING_ROUNDS.length; i++) expect(shortest[i]).toBeGreaterThan(longest[i - 1]);
  });
});
