import { describe, expect, it } from "vitest";
import { QUESTS } from "@/types/quest";
import { LEVEL_CHECK_QUESTIONS, nextStoryIndex, questLevel, recommendLevel, type LevelAnswer } from "./levelCheck";

const all = (a: LevelAnswer) => Object.fromEntries(LEVEL_CHECK_QUESTIONS.map(q => [q.id, a]));

describe("level check", () => {
  it("starts at level 1 when nothing is familiar", () => {
    expect(recommendLevel(all("never"))).toBe(1);
  });
  it("starts at the first level that is not fully familiar", () => {
    expect(recommendLevel({ ...all("can"), "l3-private": "unsure", "l5-capture": "never" })).toBe(3);
  });
  it("sends a fully confident learner to the last level", () => {
    expect(recommendLevel(all("can"))).toBe(6);
  });
  it("begins the story at the chosen level and returns to skipped levels last", () => {
    const quests = QUESTS.map(q => ({ ...q, completed: false, starsEarned: 0 }));
    const i = nextStoryIndex(quests, 3);
    expect(questLevel(quests[i])).toBe(3);
    const upperDone = quests.map(q => ({ ...q, completed: questLevel(q) >= 3, starsEarned: 0 }));
    expect(nextStoryIndex(upperDone, 3)).toBe(0);
    expect(nextStoryIndex(quests.map(q => ({ ...q, completed: true, starsEarned: 0 })), 3)).toBe(-1);
  });
});
