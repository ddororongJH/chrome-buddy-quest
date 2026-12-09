import { MERGED_MEMBERS, QUESTS, type QuestCategory } from '@/types/quest';
import type { LearningMode } from '@/features/learning/learningMode';

export type Screen = 'start' | 'tutorial' | 'complete' | 'category-picker' | 'level-check' | 'typing';
export type SavedProgress = {
  version: 2;
  screen: Screen;
  questsState: { id: string; completed: boolean; starsEarned: number }[];
  currentQuest: number;
  learningMode?: LearningMode;
  practiceQuestId?: string | null;
  teacherCategory?: QuestCategory | null;
  startLevel?: number;
};
export const STORAGE_KEY = 'win-explorer-progress-v2';

/** Recover only known records. Resume at the first unfinished task, even after a crash. */
export function parseProgress(raw: string | null): SavedProgress | null {
  try {
    const value = JSON.parse(raw || 'null');
    if (!value || typeof value !== 'object' || value.version !== 2) return null;
    const validIds = new Set(QUESTS.map(q => q.id));
    const states = new Map<string, SavedProgress['questsState'][number]>();
    for (const entry of Array.isArray(value.questsState) ? value.questsState : []) {
      if (!entry || !validIds.has(entry.id) || typeof entry.completed !== 'boolean') continue;
      const stars = typeof entry.starsEarned === 'number' && Number.isFinite(entry.starsEarned)
        ? Math.max(0, Math.min(3, Math.floor(entry.starsEarned))) : 0;
      states.set(entry.id, {id:entry.id, completed:entry.completed, starsEarned:entry.completed ? stars : 0});
    }
    const rawDone = new Set((Array.isArray(value.questsState) ? value.questsState : []).filter((e: any) => e?.completed === true).map((e: any) => e.id));
    for (const [id, members] of Object.entries(MERGED_MEMBERS))
      if (!states.has(id) && members.every(m => rawDone.has(m))) states.set(id, {id, completed:true, starsEarned:3});
    const questsState = [...states.values()];
    const mergedOf = (id: unknown) => Object.entries(MERGED_MEMBERS).find(([, members]) => members.includes(id as string))?.[0];
    const practiceId = validIds.has(value.practiceQuestId) ? value.practiceQuestId : mergedOf(value.practiceQuestId) ?? null;
    const firstUnfinished = QUESTS.findIndex(q => !states.get(q.id)?.completed);
    const currentQuest = firstUnfinished < 0 ? QUESTS.length - 1 : firstUnfinished;
    const mode: LearningMode = ['story','free-practice'].includes(value.learningMode) ? value.learningMode : 'story';
    const categories = new Set(QUESTS.map(q=>q.category));
    return {
      version:2, questsState, currentQuest,
      screen:value.screen === 'complete' && firstUnfinished < 0 ? 'complete' : 'start',
      learningMode:mode,
      practiceQuestId:practiceId,
      teacherCategory:categories.has(value.teacherCategory) ? value.teacherCategory : null,
      startLevel:Number.isInteger(value.startLevel) && value.startLevel >= 1 && value.startLevel <= 6 ? value.startLevel : 1,
    };
  } catch { return null; }
}

export function loadProgress(): SavedProgress | null {
  try { return parseProgress(localStorage.getItem(STORAGE_KEY)); } catch { return null; }
}
