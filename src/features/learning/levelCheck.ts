import { QUEST_CATEGORIES, QUEST_LEVELS, type Quest } from "@/types/quest";

export type LevelAnswer = "can" | "unsure" | "never";

export const LEVEL_ANSWERS: { id: LevelAnswer; label: string }[] = [
  { id: "can", label: "혼자 할 수 있습니다" },
  { id: "unsure", label: "해 봤지만 헷갈립니다" },
  { id: "never", label: "해 본 적이 없습니다" },
];

export const LEVEL_CHECK_QUESTIONS: { id: string; level: number; text: string; answers?: Record<LevelAnswer, string> }[] = [
  { id: "l1-open", level: 1, text: "바탕 화면의 아이콘을 더블클릭해 프로그램을 열고, 창을 잠시 내렸다가(최소화) 다시 꺼낼 수 있습니다." },
  { id: "l1-move", level: 1, text: "창의 크기를 줄이거나 창을 옆으로 옮길 수 있습니다." },
  { id: "l2-download", level: 2, text: "인터넷에서 받은 파일이 어느 폴더에 저장되는지 알고, 바로 찾을 수 있습니다." },
  { id: "l2-select", level: 2, text: "새 폴더를 만들고, 파일 여러 개를 한 번에 골라 옮길 수 있습니다." },
  { id: "l3-address", level: 3, text: "주소 표시줄에 주소를 직접 입력해 사이트에 가고, 즐겨찾기에 넣을 수 있습니다." },
  { id: "l3-private", level: 3, text: "시크릿 창(InPrivate 창)이 무엇인지 알고 열 수 있습니다." },
  { id: "l3-cookie", level: 3, text: "인터넷 쿠키가 무엇인지 알고, 브라우저에서 쿠키를 지울 수 있습니다." },
  { id: "l4-wifi", level: 4, text: "와이파이를 연결하고 소리 크기를 바꿀 수 있습니다." },
  { id: "l4-power", level: 4, text: "절전과 종료의 차이를 알고, 노트북의 전원 모드를 바꿀 수 있습니다." },
  { id: "l4-specs", level: 4, text: "내 PC의 사양(CPU, 메모리)과 Windows 버전을 찾아볼 수 있습니다." },
  { id: "l5-basic", level: 5, text: "Ctrl+C, Ctrl+V, Ctrl+Z 를 평소에 씁니다." },
  { id: "l5-capture", level: 5, text: "Win+Shift+S 로 화면의 필요한 부분만 캡처할 수 있습니다." },
  { id: "l6-ask", level: 6, text: "ChatGPT, Claude, Gemini 같은 AI에 글로 부탁해 답을 받아 본 적이 있습니다." },
  { id: "l6-data", level: 6, text: "AI에 넣으면 안 되는 자료(개인정보, 비공개 문서)를 가려낼 수 있습니다." },
  { id: "l6-github", level: 6, text: "GitHub(github.com)에 회원가입이 되어 있습니까?", answers: { can: "가입되어 있습니다", unsure: "잘 모르겠습니다", never: "가입한 적이 없습니다" } },
];

export type LevelStatus = "ok" | "review" | "new";

export function levelStatuses(answers: Record<string, LevelAnswer>): { level: number; status: LevelStatus }[] {
  return QUEST_LEVELS.map(({ level }) => {
    const mine = LEVEL_CHECK_QUESTIONS.filter(q => q.level === level).map(q => answers[q.id]);
    const status: LevelStatus = mine.every(a => a === "can") ? "ok" : mine.every(a => a === "never") ? "new" : "review";
    return { level, status };
  });
}

/** Start at the first level the learner cannot yet do alone. */
export function recommendLevel(answers: Record<string, LevelAnswer>): number {
  const first = levelStatuses(answers).find(s => s.status !== "ok");
  return first ? first.level : QUEST_LEVELS[QUEST_LEVELS.length - 1].level;
}

export const questLevel = (q: Pick<Quest, "category">) =>
  QUEST_CATEGORIES.find(c => c.id === q.category)?.level ?? 1;

/** Story order honours the chosen start level; skipped lower levels come last. */
export function nextStoryIndex(quests: Quest[], startLevel: number): number {
  const fromStart = quests.findIndex(q => !q.completed && questLevel(q) >= startLevel);
  return fromStart >= 0 ? fromStart : quests.findIndex(q => !q.completed);
}
