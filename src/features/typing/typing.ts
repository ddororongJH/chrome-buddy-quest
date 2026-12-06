const CHO = [1, 2, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 2, 1, 1, 1, 1, 1];
const JUNG = [1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 2, 2, 1, 1, 2, 2, 2, 1, 1, 2, 1];
const JONG = [0, 1, 2, 2, 1, 2, 2, 1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 1, 1];

/** Key presses on a two-set keyboard; Shift letters and combined vowels count as two. */
export function strokesOf(ch: string): number {
  const code = ch.charCodeAt(0) - 0xac00;
  if (code < 0 || code > 11171) return 1;
  return CHO[Math.floor(code / 588)] + JUNG[Math.floor((code % 588) / 28)] + JONG[code % 28];
}

export interface TypingResult {
  correct: number;
  accuracy: number;
  speed: number;
  score: number;
}

export function gradeTyping(target: string, typed: string, elapsedMs: number): TypingResult {
  const t = [...target];
  const y = [...typed.trimEnd()];
  let correct = 0;
  let strokes = 0;
  t.forEach((ch, i) => { if (y[i] === ch) { correct += 1; strokes += strokesOf(ch); } });
  const accuracy = correct / Math.max(t.length, y.length, 1);
  const minutes = Math.max(elapsedMs, 1000) / 60000;
  const speed = Math.round(strokes / minutes);
  return { correct, accuracy, speed, score: Math.round(speed * accuracy) };
}

export const TYPING_ROUNDS: readonly (readonly string[])[] = [
  ["오늘도 좋은 하루입니다.", "회의는 오후 두 시입니다.", "자료를 확인해 주세요."],
  ["보내 주신 문서는 잘 받았습니다.", "내일 오전까지 답변을 드리겠습니다.", "첨부한 파일을 열어 확인해 주세요."],
  ["받은 파일은 다운로드 폴더에 먼저 저장됩니다.", "회의 자료는 문서 폴더에 날짜별로 모아 두었습니다.", "저장하기 전에 파일 이름과 위치를 한 번 더 봅니다."],
  ["중요한 문서는 고치기 전에 다른 이름으로 저장해 원본을 남겨 둡니다.", "화면을 캡처해 담당자에게 보내면 전화로 설명하는 것보다 빠릅니다.", "자리를 비울 때에는 화면을 잠그고, 퇴근할 때에는 컴퓨터를 끕니다."],
  ["개인정보가 들어 있는 명단은 인공지능 서비스에 올리지 않고, 공개된 자료만 넣어 정리를 맡깁니다.", "인공지능이 정리해 준 내용은 그대로 쓰지 않고, 날짜와 금액과 이름을 원문과 하나씩 맞추어 봅니다.", "같은 일을 매달 되풀이한다면 순서를 글로 적어 두고, 그 순서대로 인공지능에 부탁해 시간을 줄입니다."],
  ["처음에는 느려도 괜찮습니다. 자판을 보지 않고 치는 연습을 날마다 조금씩 하면, 한 달 뒤에는 생각하는 속도로 글을 쓸 수 있게 됩니다.", "부탁하는 글은 길어도 됩니다. 무엇을, 누구에게 보여 줄 것인지, 어떤 모양으로 받고 싶은지를 차례대로 적으면 인공지능의 답이 훨씬 쓸 만해집니다.", "파일이 어디에 있는지 아는 것이 먼저입니다. 내려받은 것은 다운로드 폴더에, 직접 만든 것은 문서 폴더에 있다는 것만 기억해도 찾는 시간이 크게 줄어듭니다."],
];

export interface TypingBest { total: number; speed: number; accuracy: number; }
const BEST_KEY = "pc-ai-typing-best-v1";

export function loadTypingBest(): TypingBest | null {
  try {
    const v = JSON.parse(localStorage.getItem(BEST_KEY) || "null");
    return v && [v.total, v.speed, v.accuracy].every(n => typeof n === "number" && Number.isFinite(n)) ? v : null;
  } catch { return null; }
}

export function saveTypingBest(best: TypingBest): void {
  try { localStorage.setItem(BEST_KEY, JSON.stringify(best)); } catch { /* 저장이 막힌 브라우저에서도 게임은 계속된다 */ }
}
