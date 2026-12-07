import type { Quest, QuestCategory } from "@/types/quest";
import { QUEST_CATEGORIES } from "@/types/quest";
import type { LearningMode } from "./learningMode";

/**
 * Categories unlocked in story mode: a category unlocks once all quests
 * in the previous category are completed. First category is always unlocked.
 * Levels below the learner's chosen start level never block later ones.
 */
export function computeStoryUnlockedCategories(quests: Quest[], startLevel = 1): string[] {
  const unlocked: string[] = [];
  for (const cat of QUEST_CATEGORIES) {
    unlocked.push(cat.id);
    if (cat.level < startLevel) continue;
    const categoryQuests = quests.filter(q => q.category === cat.id);
    if (!categoryQuests.every(q => q.completed)) break;
  }
  return unlocked;
}

/**
 * Which categories are visible in the QuestPanel for the given mode.
 * - story: all (but locking is applied via unlockedCategories)
 * - free-practice: all
 * - teacher: only the selected category (or all if none selected yet)
 */
export function visibleCategoriesForMode(
  mode: LearningMode,
  teacherCategory: QuestCategory | null
): string[] {
  if (mode === "teacher" && teacherCategory) return [teacherCategory];
  return QUEST_CATEGORIES.map(c => c.id);
}

/**
 * Which categories should be treated as unlocked (no lock icon) for the mode.
 */
export function unlockedCategoriesForMode(
  mode: LearningMode,
  storyUnlocked: string[]
): string[] {
  return QUEST_CATEGORIES.map(c => c.id);
}

/** Learners may already know a later topic, so no mode locks quests behind earlier ones. */
export function strictQuestOrder(_mode: LearningMode): boolean {
  return false;
}

export function canAccessQuest(
  quest: Quest,
  index: number,
  mode: LearningMode,
  quests: Quest[],
  teacherCategory: QuestCategory | null,
  storyCurrentQuest: number
): boolean {
  if (mode === "free-practice") return true;
  if (mode === "teacher") return !teacherCategory || quest.category === teacherCategory;
  return true;
}