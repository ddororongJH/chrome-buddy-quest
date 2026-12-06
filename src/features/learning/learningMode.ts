import type { QuestCategory } from "@/types/quest";

export type LearningMode = "story" | "free-practice" | "teacher";

export const LEARNING_MODES: {
  id: LearningMode;
  label: string;
  short: string;
  description: string;
  emoji: string;
  hint: string;
}[] = [
  {
    id: "story",
    label: "순서대로 배우기",
    short: "순서대로 배우는 중",
    description: "처음부터 차례대로 배우고 실습을 하나씩 엽니다.",
    emoji: "🗺️",
    hint: "완료한 다음 실습만 순서대로 열립니다.",
  },
  {
    id: "free-practice",
    label: "원하는 실습 연습하기",
    short: "자유 연습 중",
    description: "배우고 싶은 실습을 골라서 자유롭게 연습합니다.",
    emoji: "🎯",
    hint: "연습 모드에서는 순서와 상관없이 실습을 골라서 할 수 있습니다.",
  },
  {
    id: "teacher",
    label: "강사와 함께 배우기",
    short: "강사와 함께 배우는 중",
    description: "강사가 정한 주제부터 함께 연습합니다.",
    emoji: "🧑‍🏫",
    hint: "선택한 주제 안에서 자유롭게 연습할 수 있습니다.",
  },
];

export const getLearningMode = (id: LearningMode) =>
  LEARNING_MODES.find(m => m.id === id) ?? LEARNING_MODES[0];

export const CATEGORY_DESCRIPTIONS: Record<QuestCategory, string> = {
  mouse: "마우스로 클릭하고 끄는 방법을 익힙니다.",
  windows: "시작 메뉴와 창 열기, 닫기를 배웁니다.",
  files: "폴더를 만들고 파일을 정리하는 방법을 배웁니다.",
  internet: "Edge 브라우저로 웹사이트를 봅니다.",
  chrome: "Chrome 을 열고 시크릿 모드를 써 봅니다.",
  devtools: "개발자 도구로 사이트가 주고받은 자료를 HAR 파일로 받습니다.",
  settings: "소리와 와이파이, 전원 모드와 백업을 살펴보고, 절전과 종료를 익힙니다.",
  ai: "AI 에게 글로 부탁하고, 파일을 첨부하고, 넣어도 되는 자료를 가려냅니다.",
  "sc-common": "복사, 되돌리기, 창 바꾸기, 화면 캡처처럼 어디서나 쓰는 키입니다.",
  "sc-sheet": "엑셀과 한셀에서 표를 빠르게 다루는 키입니다.",
  "sc-hwp": "한글에서 서식과 용지를 빠르게 여는 키입니다.",
};