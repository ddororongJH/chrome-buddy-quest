export type ShortcutCategory = "sc-common" | "sc-sheet" | "sc-hwp";

export interface ShortcutQuestDef {
  id: string;
  category: ShortcutCategory;
  title: string;
  description: string;
  keys: readonly string[];
  code: string;
  ctrl?: boolean;
  alt?: boolean;
  shift?: boolean;
  win?: boolean;
  app: "hangul" | "excel" | "mypc" | null;
  /** Windows itself takes these keys, so the page only sees the window lose focus. */
  os?: boolean;
  /** Let the practice app handle the key as well. */
  native?: boolean;
  /** After the keys, the learner drags an area on a practice overlay. */
  drag?: boolean;
  result: string;
}

export const SHORTCUT_QUEST_DEFS = [
  { id: "sc-undo", category: "sc-common", title: "방금 한 일 되돌리기 Ctrl+Z", description: "잘못 지우거나 잘못 입력했을 때 바로 전 상태로 되돌립니다. 거의 모든 프로그램에서 같습니다.", keys: ["Ctrl", "Z"], code: "KeyZ", ctrl: true, app: "hangul", native: true, result: "바로 전 작업이 취소됩니다. 여러 번 누르면 계속 앞으로 되돌아갑니다." },
  { id: "sc-select-all", category: "sc-common", title: "전체 선택 Ctrl+A", description: "문서의 글 전체나 폴더 안의 파일 전체를 한 번에 고릅니다.", keys: ["Ctrl", "A"], code: "KeyA", ctrl: true, app: "hangul", native: true, result: "문서 전체가 선택됩니다. 폴더에서는 파일 전체가 선택됩니다." },
  { id: "sc-find", category: "sc-common", title: "찾기 Ctrl+F", description: "긴 문서나 웹 페이지에서 낱말을 찾습니다. 한글, 엑셀, 인터넷에서 모두 같습니다.", keys: ["Ctrl", "F"], code: "KeyF", ctrl: true, app: null, result: "찾기 창이 열립니다. 찾을 낱말을 입력하고 Enter 를 누르면 됩니다." },
  { id: "sc-alt-tab", category: "sc-common", title: "열린 창 바꾸기 Alt+Tab", description: "여러 프로그램을 열어 두고 오갈 때 씁니다. 마우스로 작업 표시줄을 누르는 것보다 빠릅니다.", keys: ["Alt", "Tab"], code: "Tab", alt: true, app: null, os: true, result: "열려 있는 창 목록이 나오고, Alt 를 누른 채 Tab 을 누를 때마다 다음 창으로 넘어갑니다." },
  { id: "sc-win-d", category: "sc-common", title: "바탕 화면 바로 보기 Win+D", description: "창이 많이 열려 있을 때 한 번에 모두 내리고 바탕 화면을 봅니다. 한 번 더 누르면 원래대로 돌아옵니다.", keys: ["Win", "D"], code: "KeyD", win: true, app: null, os: true, result: "열린 창이 모두 내려가고 바탕 화면이 보입니다. 다시 누르면 창이 돌아옵니다." },
  { id: "sc-win-e", category: "sc-common", title: "파일 탐색기 열기 Win+E", description: "파일을 찾을 때 가장 빨리 탐색기를 여는 방법입니다.", keys: ["Win", "E"], code: "KeyE", win: true, app: null, os: true, result: "파일 탐색기가 열립니다. 문서, 다운로드 폴더로 바로 갈 수 있습니다." },
  { id: "sc-new-desktop", category: "sc-common", title: "새 데스크톱 열기 Win+Ctrl+D", description: "지금 화면은 그대로 두고 빈 화면을 하나 더 만듭니다. 업무용 창과 개인용 창을 나눠 둘 때 씁니다. 누르면 빈 화면이 나오니 놀라지 말고 Win+Ctrl+← 로 이 화면에 돌아오세요. 모두 보기는 Win+Tab 입니다.", keys: ["Win", "Ctrl", "D"], code: "KeyD", win: true, ctrl: true, app: null, os: true, result: "빈 새 데스크톱으로 넘어갔다가 돌아오셨습니다. 돌아올 때는 Win+Ctrl+← 를 누르고, 필요 없는 데스크톱은 그 화면에서 Win+Ctrl+F4 로 닫습니다. 닫아도 창은 옆 데스크톱으로 옮겨질 뿐 꺼지지 않습니다." },
  { id: "sc-copy-path", category: "sc-common", title: "파일 위치(경로) 복사 Ctrl+Shift+C", description: "파일이 어디 있는지를 글자로 복사합니다. 메신저로 위치를 알려 주거나, AI에게 \"이 파일을 읽어 줘\" 하고 위치를 알려 줄 때 씁니다. Windows 11 파일 탐색기에서 됩니다.", keys: ["Ctrl", "Shift", "C"], code: "KeyC", ctrl: true, shift: true, app: "mypc", result: "\"C:\\Users\\사용자\\Documents\\파일이름.txt\" 처럼 따옴표가 붙은 전체 위치가 복사됩니다. Ctrl+V 로 붙여 넣으면 됩니다." },
  { id: "sc-capture", category: "sc-common", title: "화면 캡처 Win+Shift+S", description: "화면의 원하는 부분만 그림으로 떠서 문서나 메신저에 붙여 넣습니다. 오류 화면을 담당자에게 보낼 때 꼭 필요합니다.", keys: ["Win", "Shift", "S"], code: "KeyS", win: true, shift: true, app: null, os: true, drag: true, result: "캡처한 그림이 복사되었습니다. 문서나 메신저에서 Ctrl+V 로 붙여 넣으면 됩니다." },

  { id: "sc-xl-edit", category: "sc-sheet", title: "칸 내용 고치기 F2", description: "칸을 두 번 누르지 않고 내용을 고칩니다. 그냥 입력하면 내용이 통째로 바뀌지만 F2 는 뒤에 이어서 고칩니다.", keys: ["F2"], code: "F2", app: "excel", result: "선택한 칸이 고치기 상태가 되고 커서가 내용 끝에 놓입니다." },
  { id: "sc-xl-jump", category: "sc-sheet", title: "자료 끝으로 가기 Ctrl+↓", description: "수백 줄짜리 표에서 휠을 굴리지 않고 마지막 줄로 바로 갑니다. 방향키 네 개 모두 됩니다.", keys: ["Ctrl", "↓"], code: "ArrowDown", ctrl: true, app: "excel", result: "자료가 이어진 마지막 칸으로 한 번에 이동합니다." },
  { id: "sc-xl-range", category: "sc-sheet", title: "끝까지 한 번에 고르기 Ctrl+Shift+↓", description: "긴 열을 마우스로 끌지 않고 끝까지 선택합니다. 합계를 내거나 복사할 범위를 잡을 때 씁니다.", keys: ["Ctrl", "Shift", "↓"], code: "ArrowDown", ctrl: true, shift: true, app: "excel", result: "지금 칸부터 자료의 마지막 칸까지 선택됩니다." },
  { id: "sc-xl-format", category: "sc-sheet", title: "셀 서식 창 열기 Ctrl+1", description: "숫자에 쉼표 넣기, 날짜 모양, 테두리 같은 서식을 한 창에서 정합니다. 숫자 1 은 글자판 위쪽 줄의 1 입니다.", keys: ["Ctrl", "1"], code: "Digit1", ctrl: true, app: "excel", result: "셀 서식 창이 열립니다. 표시 형식, 맞춤, 테두리를 여기서 바꿉니다." },
  { id: "sc-xl-newline", category: "sc-sheet", title: "칸 안에서 줄 바꾸기 Alt+Enter", description: "한 칸 안에 두 줄 이상 적을 때 씁니다. Enter 만 누르면 아래 칸으로 내려갑니다.", keys: ["Alt", "Enter"], code: "Enter", alt: true, app: "excel", result: "같은 칸 안에서 줄이 바뀝니다." },
  { id: "sc-xl-date", category: "sc-sheet", title: "오늘 날짜 넣기 Ctrl+;", description: "오늘 날짜를 직접 입력하지 않고 바로 넣습니다. ; 는 L 오른쪽 키입니다.", keys: ["Ctrl", ";"], code: "Semicolon", ctrl: true, app: "excel", result: "선택한 칸에 오늘 날짜가 들어갑니다." },

  { id: "sc-hw-char", category: "sc-hwp", title: "글자 모양 Alt+L", description: "글꼴, 크기, 진하게, 장평, 자간을 한 창에서 바꿉니다. 공문 서식을 맞출 때 가장 많이 씁니다.", keys: ["Alt", "L"], code: "KeyL", alt: true, app: "hangul", result: "글자 모양 창이 열립니다. 글자를 먼저 고른 뒤 누르면 그 글자에만 적용됩니다." },
  { id: "sc-hw-para", category: "sc-hwp", title: "문단 모양 Alt+T", description: "줄 간격, 들여쓰기, 정렬을 바꿉니다.", keys: ["Alt", "T"], code: "KeyT", alt: true, app: "hangul", result: "문단 모양 창이 열립니다. 줄 간격과 여백을 여기서 맞춥니다." },
  { id: "sc-hw-page", category: "sc-hwp", title: "편집 용지 F7", description: "용지 크기와 위아래·좌우 여백을 정합니다. 문서가 한 쪽을 조금 넘을 때 여백을 줄여 맞춥니다.", keys: ["F7"], code: "F7", app: "hangul", result: "편집 용지 창이 열립니다. 용지 종류와 여백을 바꿀 수 있습니다." },
  { id: "sc-hw-break", category: "sc-hwp", title: "쪽 나누기 Ctrl+Enter", description: "Enter 를 여러 번 눌러 다음 쪽으로 넘기지 않고, 그 자리에서 바로 새 쪽을 시작합니다.", keys: ["Ctrl", "Enter"], code: "Enter", ctrl: true, app: "hangul", result: "커서 뒤의 내용이 다음 쪽으로 넘어갑니다. 앞쪽을 고쳐도 밀리지 않습니다." },
  { id: "sc-hw-saveas", category: "sc-hwp", title: "다른 이름으로 저장 Alt+V", description: "원본은 그대로 두고 새 파일로 저장합니다. 작년 문서를 올해 문서로 고쳐 쓸 때 원본을 지키는 방법입니다.", keys: ["Alt", "V"], code: "KeyV", alt: true, app: "hangul", result: "다른 이름으로 저장 창이 열립니다. 저장 위치와 파일 이름을 확인하고 저장합니다." },
] as const satisfies readonly ShortcutQuestDef[];

export type ShortcutQuestType = (typeof SHORTCUT_QUEST_DEFS)[number]["id"];

export const SHORTCUT_QUEST_MAP: Record<string, ShortcutQuestDef> = Object.fromEntries(
  SHORTCUT_QUEST_DEFS.map(d => [d.id, d]),
);

const where = (d: ShortcutQuestDef) => (d.app === "hangul" ? "한글 창에서 " : d.app === "excel" ? "엑셀 창에서 " : d.app === "mypc" ? "파일 탐색기에서 파일을 한 번 눌러 고른 뒤 " : "");

export const shortcutInstruction = (d: ShortcutQuestDef) =>
  d.drag
    ? `${d.keys.join(" + ")} 를 함께 누른 뒤, 화면이 어두워지면 마우스로 끌어 캡처할 부분을 정하세요.`
    : `${where(d)}${d.keys.slice(0, -1).join(" 와 ")}${d.keys.length > 1 ? " 를 누른 채로 " : ""}${d.keys[d.keys.length - 1]} 키를 누르세요.`;

export const shortcutHint = (d: ShortcutQuestDef) =>
  `${d.keys.join(" + ")} 입니다. 앞의 키를 먼저 누르고 있다가 마지막 키를 누르세요. 키보드로 되지 않으면 화면 아래의 '화면에서 누르기' 를 쓰세요.`;
