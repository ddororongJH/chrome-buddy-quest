import { SHORTCUT_QUEST_DEFS, shortcutHint, shortcutInstruction, type ShortcutCategory, type ShortcutQuestType } from "./shortcutQuests";

export interface Quest {
  id: string;
  title: string;
  description: string;
  instruction: string;
  points: number;
  completed: boolean;
  starsEarned: number;
  type: QuestType;
  category: QuestCategory;
  hint?: string;
  termKey?: string;
  /** Step-by-step guidance for the harder exercises. */
  steps?: string[];
  /** Merged task: each stage reuses an existing quest's validator, in order. */
  chain?: QuestStage[];
}

export interface QuestStage {
  id: string;
  type: QuestType;
  title: string;
  instruction: string;
  hint?: string;
  termKey?: string;
  steps?: string[];
}

export type QuestCategory = "mouse" | "windows" | "files" | "internet" | "chrome" | "devtools" | "settings" | "ai" | ShortcutCategory;

export type QuestType =
  | "click"
  | "double-click"
  | "right-click"
  | "drag-drop"
  | "start-menu"
  | "open-mypc"
  | "close-mypc"
  | "create-file"
  | "rename-folder"
  | "delete-file"
  | "multi-select"
  | "shift-select"
  | "permanent-delete"
  | "folder-user"
  | "folder-documents"
  | "folder-programs"
  | "zip-compress"
  | "zip-extract"
  | "wheel-scroll"
  | "window-move-resize"
  | "start-search"
  | "open-browser"
  | "type-url"
  | "edge-favorite-add"
  | "edge-favorite-open"
  | "edge-download-file"
  | "edge-download-reveal"
  | "edge-download-move"
  | "edge-download-location"
  | "edge-find-text"
  | "edge-restore-tab"
  | "edge-clear-cookies"
  | "close-edge"
  | "volume-control"
  | "wifi-on"
  | "wifi-connect"
  | "hotspot-on"
  | "shortcut-copy"
  | "shortcut-paste"
  | "shortcut-save"
  | "shortcut-alt-tab"
  | "shortcut-emoji"
  | "open-hangul"
  | "hangul-typing"
  | "hangul-font-size"
  | "hangul-font-family"
  | "hangul-image"
  | "hangul-image-resize"
  | "hangul-table"
  | "hangul-save"
  | "hangul-open-file"
  | "open-excel"
  | "excel-input"
  | "open-ppt"
  | "ppt-text"
  | "ppt-font-size"
  | "ppt-font-family"
  | "ppt-image"
  | "ppt-image-resize"
  | "shutdown"
  | "sleep"
  | "edge-inprivate"
  | "chrome-open"
  | "chrome-incognito"
  | "chrome-har-jobs"
  | "chrome-har-bids"
  | "chrome-sync"
  | "chrome-extension"
  | "chrome-devmode"
  | "power-mode"
  | "ms-account"
  | "ms-profile"
  | "pc-specs"
  | "windows-version"
  | "ai-open"
  | "ai-ask"
  | "folder-claude"
  | "ai-attach-har"
  | "ai-data-check"
  | "ai-ready-check"
  | "ai-github-signup"
  | ShortcutQuestType;

export const QUEST_LEVELS: { level: number; label: string; summary: string }[] = [
  { level: 1, label: "1단계 · 마우스와 창", summary: "클릭, 더블클릭, 창 열고 닫기" },
  { level: 2, label: "2단계 · 파일은 어디에", summary: "폴더 만들기, 여러 파일 고르기, 지우기, 폴더 구조" },
  { level: 3, label: "3단계 · 인터넷", summary: "Edge, Chrome, 시크릿 모드, 계정 동기화, 확장 프로그램, HAR" },
  { level: 4, label: "4단계 · 설정과 전원", summary: "소리, 와이파이, 전원 모드, 백업, 절전, 종료" },
  { level: 5, label: "5단계 · 단축키", summary: "공통, 엑셀·한셀, 한글" },
  { level: 6, label: "6단계 · AI 활용", summary: "부탁하기, 파일 첨부, 자료 가려내기, 맡기기 전 점검" },
];

export const QUEST_CATEGORIES: { id: QuestCategory; label: string; emoji: string; level: number }[] = [
  { id: "mouse", label: "마우스 연습", emoji: "🖱️", level: 1 },
  { id: "windows", label: "윈도우 기본", emoji: "🪟", level: 1 },
  { id: "files", label: "파일과 폴더", emoji: "📁", level: 2 },
  { id: "internet", label: "인터넷 (Edge)", emoji: "🌐", level: 3 },
  { id: "chrome", label: "Chrome, 계정, 확장 프로그램", emoji: "🕶️", level: 3 },
  { id: "devtools", label: "개발자 도구와 HAR", emoji: "🧰", level: 3 },
  { id: "settings", label: "설정과 전원", emoji: "⚙️", level: 4 },
  { id: "sc-common", label: "어디서나 쓰는 단축키", emoji: "⌨️", level: 5 },
  { id: "sc-sheet", label: "엑셀·한셀 단축키", emoji: "📊", level: 5 },
  { id: "sc-hwp", label: "한글 단축키", emoji: "📝", level: 5 },
  { id: "ai", label: "AI 도우미 쓰기", emoji: "🤖", level: 6 },
];

export const TERMS: Record<string, { term: string; meaning: string; emoji: string }> = {
  click: { term: "클릭", meaning: "마우스 왼쪽 버튼을 한 번 누르는 것입니다. 무언가를 선택할 때 사용합니다.", emoji: "👆" },
  "double-click": { term: "더블클릭", meaning: "마우스 왼쪽 버튼을 빠르게 두 번 누르는 것입니다. 프로그램을 실행할 때 사용합니다.", emoji: "👆👆" },
  "right-click": { term: "마우스 오른쪽 버튼 클릭", meaning: "마우스 오른쪽 버튼을 누르는 것입니다. 숨겨진 메뉴가 나타납니다.", emoji: "🖱️" },
  "drag-drop": { term: "드래그 앤 드롭", meaning: "마우스 왼쪽 버튼을 누른 채로 끌어서 놓는 것입니다. 파일을 옮길 때 사용합니다.", emoji: "✋" },
  "start-menu": { term: "시작 메뉴", meaning: "윈도우 버튼을 누르면 나오는 메뉴입니다. 프로그램을 찾거나 설정을 바꿀 수 있습니다.", emoji: "🪟" },
  taskbar: { term: "작업 표시줄", meaning: "화면 맨 아래에 있는 긴 줄입니다. 자주 쓰는 프로그램을 빠르게 실행할 수 있습니다.", emoji: "📌" },
  folder: { term: "폴더", meaning: "파일을 정리해서 넣어두는 서류철 같은 것입니다.", emoji: "📁" },
  url: { term: "URL(주소)", meaning: "인터넷에서 웹사이트를 찾아가는 주소입니다. 예: naver.com", emoji: "🔗" },
  save: { term: "저장", meaning: "작업한 내용을 컴퓨터에 보관하는 것입니다. 저장하지 않으면 사라질 수 있습니다.", emoji: "💾" },
  shutdown: { term: "시스템 종료", meaning: "컴퓨터를 안전하게 끄는 방법입니다. 시작 → 전원 → 시스템 종료 순서로 하세요.", emoji: "🔴" },
  volume: { term: "볼륨(소리 크기)", meaning: "스피커에서 나오는 소리의 크기입니다. 작업 표시줄의 🔊 아이콘에서 조절할 수 있습니다.", emoji: "🔊" },
  account: { term: "계정", meaning: "서비스를 쓰는 나만의 자리입니다. 아이디(보통 이메일)와 암호로 들어갑니다. Microsoft 계정 하나로 Windows, OneDrive, Outlook 을 함께 씁니다.", emoji: "🪪" },
  specs: { term: "사양", meaning: "컴퓨터의 성능 목록입니다. 프로세서(CPU)는 계산 속도, 메모리(RAM)는 한 번에 여러 일을 하는 힘, 버전은 Windows 가 얼마나 최신인지를 뜻합니다.", emoji: "🖥️" },
  cookie: { term: "쿠키", meaning: "사이트가 내 브라우저에 맡겨 두는 작은 메모입니다. 로그인 상태나 설정을 기억합니다. 지우면 사이트마다 로그아웃됩니다.", emoji: "🍪" },
  zip: { term: "압축(ZIP)", meaning: "여러 파일을 .zip 파일 하나로 묶는 것입니다. 보내기 쉽고 크기가 줄어듭니다. 받은 쪽은 '모두 압축 풀기' 로 다시 꺼내 씁니다.", emoji: "🗜️" },
  wifi: { term: "와이파이(Wi-Fi)", meaning: "선 없이 인터넷에 연결하는 방법입니다. 네트워크를 선택하고 비밀번호를 입력하면 연결됩니다.", emoji: "📶" },
  shortcut: { term: "단축키", meaning: "키보드 두 개 이상을 동시에 눌러서 빠르게 명령하는 방법입니다. 예: Ctrl+C는 복사입니다.", emoji: "⌨️" },
};

export const PRAISE_MESSAGES = [
  { text: "잘하셨습니다. 그대로 하시면 됩니다.", emoji: "👍" },
  { text: "정확합니다. 다음으로 넘어가셔도 좋습니다.", emoji: "✅" },
  { text: "좋습니다. 한 가지를 더 익히셨습니다.", emoji: "👏" },
  { text: "완료했습니다. 천천히 하셔도 충분합니다.", emoji: "🙂" },
  { text: "맞습니다. 실제 컴퓨터에서도 같은 방법입니다.", emoji: "💻" },
];

export const WRONG_CLICK_HINTS: Record<QuestType, string> = {
  click: "반짝이는 ⭐ 별을 눌러 보세요.",
  "double-click": "'내 PC' 아이콘을 두 번 빠르게 눌러 보세요.",
  "right-click": "바탕화면의 빈 곳에서 마우스 오른쪽 버튼을 누르세요.",
  "drag-drop": "파일을 누른 채로 폴더까지 끄세요.",
  "start-menu": "화면 맨 아래 가운데의 윈도우 모양 버튼을 누르세요.",
  "open-mypc": "'내 PC' 아이콘을 두 번 빠르게 누르세요.",
  "close-mypc": "'내 PC' 창의 오른쪽 위 X 버튼을 누르세요.",
  "create-file": "바탕화면 빈 곳에서 마우스 오른쪽 버튼을 눌러 보세요.",
  "rename-folder": "폴더에서 마우스 오른쪽 버튼을 눌러 '이름 바꾸기' 또는 F2 키를 누르세요.",
  "delete-file": "파일을 먼저 누른 다음, 마우스 오른쪽 버튼 → 삭제 또는 Del 키를 누르세요.",
  "open-browser": "화면 맨 아래에서 Edge 아이콘을 찾아 누르세요.",
  "type-url": "주소창에 naver.com 을 입력하고 Enter 를 누르세요.",
  "edge-favorite-add": "연습 사이트를 열고 주소창의 별을 눌러 이름과 폴더를 확인한 뒤 저장하세요.",
  "edge-favorite-open": "즐겨찾기 목록에서 저장한 연습 사이트를 눌러 다시 여세요. 목록이 비어 있으면 먼저 별로 추가하세요.",
  "edge-download-file": "연습 사이트의 안전한 인터넷 안내 파일을 내려받으세요. 파일이 다운로드 목록에 생겼는지 확인하세요.",
  "edge-download-reveal": "다운로드 목록에서 받은 파일의 ‘폴더에 표시’를 누르세요. 목록이 비어 있으면 먼저 파일을 내려받으세요.",
  "edge-download-move": "다운로드한 파일을 고르고 잘라내기 → 다른 폴더 → 붙여넣기 순서로 옮기세요.",
  "edge-download-location": "Edge 설정의 다운로드에서 저장 위치를 ‘다운로드’ 이외의 폴더로 바꾸세요.",
  "edge-find-text": "안전 안내가 있는 연습 사이트에서 Ctrl+F를 누르고 ‘안전’을 찾으세요.",
  "edge-clear-cookies": "Edge 오른쪽 위 … 메뉴 → '검색 데이터 삭제' 를 열고, '쿠키 및 기타 사이트 데이터' 를 체크한 채 '지금 지우기' 를 누르세요.",
  "edge-restore-tab": "연습 사이트를 연 탭을 닫은 다음, 남은 탭 위에서 마우스 오른쪽 버튼을 누르고 '닫힌 탭 다시 열기'를 고르세요. 단축키는 Ctrl+Shift+T입니다.",
  "close-edge": "Edge 창의 오른쪽 위 X 버튼을 누르세요.",
  "volume-control": "작업 표시줄 오른쪽의 🔊 아이콘을 눌러 슬라이더를 50 까지 옮기세요.",
  "wifi-on": "작업 표시줄 오른쪽의 🌐 아이콘을 누르고, 빠른 설정의 Wi-Fi 단추 왼쪽 부분을 눌러 파랗게 켜세요.",
  "hotspot-on": "작업 표시줄 오른쪽의 🌐 아이콘을 누르고, 빠른 설정의 '모바일 핫스팟' 단추를 누르세요.",
  "wifi-connect": "🌐 아이콘 → '우리집 WiFi' → 비밀번호 12345678 → 연결 순서입니다.",
  "shortcut-copy": "Ctrl 을 누른 채로 C 를 누르세요.",
  "shortcut-paste": "Ctrl 을 누른 채로 V 를 누르세요.",
  "shortcut-save": "Ctrl 을 누른 채로 S 를 누르세요.",
  "shortcut-alt-tab": "Alt 를 누른 채로 Tab 을 누르세요.",
  "shortcut-emoji": "실제 Windows 이모지는 Win+. 입니다. 여기서는 한글에서 Ctrl+. 또는 이모지 버튼으로 연습하세요.",
  "multi-select": "Ctrl 을 누른 채로 파일을 두 개 이상 누르세요.",
  "shift-select": "문서 폴더에서 첫 파일을 한 번 누르고, Shift 를 누른 채 아래쪽 파일을 누르세요.",
  "permanent-delete": "파일을 한 번 눌러 고른 뒤 Shift 를 누른 채 Del 을 누르고, 확인 창에서 '영구 삭제' 를 누르세요.",
  "folder-user": "내 PC → 로컬 디스크 (C:) → 사용자 (Users) → 사용자 순서로 두 번씩 눌러 여세요.",
  "folder-documents": "사용자 폴더 안에서 '문서' 를 두 번 눌러 여세요. 왼쪽 목록의 '문서' 가 아니라 사용자 폴더 안의 것입니다.",
  "zip-compress": "문서 폴더에서 Ctrl 을 누른 채 파일을 두 개 이상 고르고, 오른쪽 클릭 → 'ZIP 파일로 압축' 을 누르세요.",
  "zip-extract": "다운로드 폴더의 .zip 파일을 오른쪽 클릭 → '모두 압축 풀기…' → '압축 풀기' 순서입니다.",
  "folder-programs": "내 PC → 로컬 디스크 (C:) → Program Files 순서로 두 번씩 눌러 여세요.",
  "wheel-scroll": "내 PC 창 위에서 마우스 가운데 휠을 아래로 굴리세요.",
  "window-move-resize": "위쪽 제목 줄을 끌거나, 오른쪽 아래 모서리를 끌어 크기를 바꾸세요.",
  "start-search": "시작 메뉴를 열고 검색 칸에 '메모장' 을 입력하세요.",
  "open-hangul": "바탕화면에서 파란 '한' 아이콘을 두 번 빠르게 누르세요.",
  "hangul-typing": "문서 영역을 누르고 '안녕하세요' 를 입력하세요.",
  "hangul-font-size": "글자를 파랗게 고른 뒤, 글자 크기에서 20 을 고르세요.",
  "hangul-font-family": "글자를 파랗게 고른 뒤, 글꼴에서 '돋움' 을 고르세요.",
  "hangul-image": "위쪽 도구 모음의 🖼️ 그림 버튼을 누르세요.",
  "hangul-image-resize": "그림 모서리의 파란 점을 끌어서 크기를 바꾸세요.",
  "hangul-table": "위쪽 도구 모음에서 격자 무늬 표 버튼을 누르세요.",
  "hangul-save": "위쪽 도구 모음의 💾 저장 버튼을 누르세요.",
  "hangul-open-file": "위쪽 도구 모음의 📂 불러오기 버튼을 누르세요.",
  "open-excel": "바탕화면의 초록색 X 아이콘을 두 번 빠르게 누르세요.",
  "excel-input": "A1 칸을 누르고 100 을 입력한 뒤 Enter 를 누르세요.",
  "open-ppt": "바탕화면의 주황색 P 아이콘을 두 번 빠르게 누르세요.",
  "ppt-text": "제목 자리를 누르고 '나의 발표' 를 입력하세요.",
  "ppt-font-size": "글자를 파랗게 고른 뒤, 글자 크기에서 28 을 고르세요.",
  "ppt-font-family": "글자를 파랗게 고른 뒤, 글꼴에서 '바탕' 을 고르세요.",
  "ppt-image": "위쪽 도구 모음의 🖼️ 그림 버튼을 누르세요.",
  "ppt-image-resize": "그림 모서리의 파란 점을 끌어서 크기를 바꾸세요.",
  shutdown: "시작 → 전원 → 시스템 종료 순서로 누르세요.",
  sleep: "시작 → 전원 → 절전 순서로 누르세요.",
  "edge-inprivate": "Edge 오른쪽 위의 점 세 개(…) 메뉴에서 '새 InPrivate 창' 을 누르세요.",
  "chrome-open": "화면 맨 아래 작업 표시줄에서 동그란 Chrome 아이콘을 누르세요.",
  "chrome-incognito": "Chrome 오른쪽 위의 점 세 개(⋮) 메뉴에서 '새 시크릿 창' 을 누르세요.",
  "chrome-har-jobs": "구인구직 사이트를 연 뒤 F12 → 새로 고침 → 'HAR 내보내기 (정리됨)' 순서입니다.",
  "chrome-har-bids": "입찰공고 사이트를 연 뒤 F12 → 새로 고침 → 'HAR 내보내기 (정리됨)' 순서입니다.",
  "chrome-sync": "Chrome 주소창 오른쪽의 사람 모양 단추를 누른 뒤 'Chrome 에 로그인' 을 누르세요.",
  "chrome-extension": "웹 스토어에서 프로그램 하나를 고른 뒤 'Chrome에 추가' → '확장 프로그램 추가' 순서입니다.",
  "chrome-devmode": "점 세 개(⋮) 메뉴 → 확장 프로그램 관리 화면의 오른쪽 위에 '개발자 모드' 스위치가 있습니다.",
  "power-mode": "설정 → 시스템 → 전원 & 배터리 → 전원 모드에서 '최고의 전력 효율성' 을 고르세요.",
  "ms-account": "설정 → 계정 → '사용자 정보' 의 'Microsoft 계정 만들기' 로 가입한 뒤 '가입을 마쳤습니다' 를 고르세요.",
  "ms-profile": "설정 → 계정 → '사용자 정보' 에서 프로필 사진 하나를 고르세요.",
  "pc-specs": "설정 → 시스템 → 정보에서 '장치 사양' 옆의 '복사' 를 누르세요.",
  "windows-version": "설정 → 시스템 → 정보에서 'Windows 사양' 옆의 '복사' 를 누르세요.",
  "ai-open": "화면 맨 아래 작업 표시줄에서 주황색 네모 안의 로봇 아이콘을 누르세요.",
  "ai-ask": "아래쪽 입력 칸에 열 글자 이상 적고 Enter 를 누르세요.",
  "folder-claude": "내 PC → 로컬 디스크 (C:) → 사용자 (Users) → 사용자 → .claude 순서로 두 번씩 눌러 여세요.",
  "ai-attach-har": "입력 칸 왼쪽의 종이 클립 단추를 눌러 .har 파일을 고른 뒤, 부탁할 말을 적고 보내세요.",
  "ai-data-check": "AI 도우미 창 위쪽의 '자료 넣기 전 확인' 을 누르고, 다섯 자료를 모두 고른 뒤 '확인' 을 누르세요.",
  "ai-ready-check": "AI 도우미 창 위쪽의 '맡기기 전 점검' 을 누르고 다섯 물음에 모두 답하세요.",
  "ai-github-signup": "AI 도우미 창 위쪽의 'GitHub 가입' 을 누르고, 가입을 마친 뒤 '가입을 마쳤습니다' 를 고르세요.",
  ...(Object.fromEntries(SHORTCUT_QUEST_DEFS.map(d => [d.id, shortcutHint(d)])) as Record<ShortcutQuestType, string>),
};

const QUEST_POOL: Omit<Quest, "completed" | "starsEarned">[] = [
  // Mouse basics
  {
    id: "right-click", title: "오른쪽 버튼으로 메뉴 열기", description: "오른쪽 버튼을 누르면 할 수 있는 일의 목록이 나옵니다.",
    instruction: "바탕화면의 빈 곳에서 마우스 오른쪽 버튼을 누르세요.",
    points: 15, type: "right-click", category: "mouse",
    hint: "아이콘이 없는 빈 자리에서 오른쪽 버튼을 한 번 누르시면 됩니다.", termKey: "right-click",
  },
  {
    id: "drag-drop", title: "끌어서 옮기기", description: "파일을 누른 채로 끌어 폴더에 넣습니다.",
    instruction: "파일을 왼쪽 버튼으로 누른 채 폴더 위까지 끌고 가서 손을 떼세요.",
    points: 20, type: "drag-drop", category: "mouse",
    hint: "버튼에서 손을 떼지 말고 폴더 위까지 가져간 다음에 놓으세요.", termKey: "drag-drop",
  },
  // Windows basics
  {
    id: "start-menu", title: "시작 버튼 누르기", description: "프로그램을 찾을 때 가장 먼저 누르는 버튼입니다.",
    instruction: "화면 맨 아래 가운데에 있는 창문 모양의 시작 버튼을 누르세요.",
    points: 10, type: "start-menu", category: "windows",
    hint: "화면 맨 아래 긴 줄(작업 표시줄)의 가운데에 있는 네모 창 모양 버튼입니다.", termKey: "start-menu",
  },
  {
    id: "start-search", title: "이름으로 프로그램 찾기", description: "프로그램 위치를 몰라도 이름을 입력하면 찾을 수 있습니다.",
    instruction: "시작 버튼을 누른 뒤 검색 칸에 '메모장' 을 입력하세요.",
    points: 15, type: "start-search", category: "windows",
    hint: "시작 메뉴 맨 위의 검색 칸을 먼저 누르고 '메모장' 이라고 입력하세요.",
    termKey: "start-menu",
  },
  {
    id: "open-mypc", title: "내 PC 열기", description: "내 PC는 컴퓨터 안의 폴더와 파일을 보는 곳입니다.",
    instruction: "바탕화면의 '내 PC' 아이콘을 빠르게 두 번 눌러 여세요.",
    points: 15, type: "open-mypc", category: "windows",
    hint: "빠르게 두 번 누르면 창이 열립니다.",
  },
  {
    id: "create-file", title: "새 폴더 만들기", description: "폴더는 서류를 모아 두는 서류철과 같습니다.",
    instruction: "바탕화면 빈 곳에서 오른쪽 버튼 → '새로 만들기' → '폴더' 순서로 누르세요.",
    points: 20, type: "create-file", category: "files",
    hint: "빈 곳에서 오른쪽 버튼을 누르면 나오는 목록에서 '새로 만들기' 를 찾으세요.", termKey: "folder",
  },
  {
    id: "rename-folder", title: "폴더 이름 바꾸기", description: "알아보기 쉬운 이름을 붙여 두면 나중에 찾기 쉽습니다.",
    instruction: "폴더에서 오른쪽 버튼 → '이름 바꾸기' 를 누르거나, 폴더를 한 번 누른 뒤 F2 키를 누르세요. 새 이름을 입력하고 Enter 를 누르세요.",
    points: 15, type: "rename-folder", category: "files",
    hint: "이름을 다 입력한 뒤 Enter 를 눌러야 바뀝니다.", termKey: "folder",
  },
  {
    id: "delete-file", title: "파일 지우기", description: "지운 파일은 휴지통으로 가며, 휴지통에서 되살릴 수 있습니다.",
    instruction: "파일을 한 번 눌러 고른 뒤, 오른쪽 버튼 → '삭제' 를 누르거나 Del 키를 누르세요.",
    points: 15, type: "delete-file", category: "files",
    hint: "먼저 파일을 한 번 눌러 고르세요. 그 다음 오른쪽 버튼 → 삭제 또는 Del 키입니다.",
  },
  {
    id: "multi-select", title: "여러 파일 한꺼번에 고르기", description: "여러 파일을 한 번에 옮기거나 지울 때 씁니다.",
    instruction: "Ctrl 키를 누른 채로 파일을 두 개 이상 차례로 누르세요.",
    points: 15, type: "multi-select", category: "files",
    hint: "Ctrl 키에서 손을 떼지 말고 파일을 하나씩 누르세요.",
  },
  {
    id: "shift-select", title: "이어진 파일 한꺼번에 고르기(Shift)", description: "나란히 있는 파일 여러 개는 처음과 끝만 눌러서 한 번에 고릅니다. 떨어져 있는 파일은 Ctrl, 이어진 파일은 Shift 입니다.",
    instruction: "문서 폴더에서 첫 번째 파일을 한 번 누른 뒤, Shift 키를 누른 채로 몇 칸 아래 파일을 누르세요. 세 개 이상 고르면 됩니다.",
    points: 15, type: "shift-select", category: "files",
    hint: "첫 파일은 그냥 한 번 누르고, 끝 파일을 누를 때만 Shift 를 누르고 계세요.", termKey: "shortcut",
  },
  {
    id: "permanent-delete", title: "휴지통 없이 바로 지우기(Shift+Del)", description: "Shift+Del 로 지운 파일은 휴지통에 들어가지 않아 되살릴 수 없습니다. 개인정보가 담긴 파일을 확실히 지울 때 쓰고, 평소에는 Del 만 쓰는 것이 안전합니다.",
    instruction: "문서 폴더에서 연습 파일 하나를 눌러 고른 뒤, Shift 키를 누른 채 Del 키를 누르세요. 확인 창이 나오면 '영구 삭제' 를 누르세요.",
    points: 20, type: "permanent-delete", category: "files",
    hint: "확인 창이 한 번 나옵니다. 실제 컴퓨터에서도 이 창에서 '예' 를 누르면 되돌릴 수 없습니다.", termKey: "shortcut",
  },
  {
    id: "folder-user", title: "내 사용자 폴더 찾아가기", description: "컴퓨터에는 쓰는 사람마다 폴더가 하나씩 있습니다. 문서, 다운로드, 바탕 화면이 모두 이 사용자 폴더 안에 들어 있습니다.",
    instruction: "내 PC에서 '로컬 디스크 (C:)' → '사용자 (Users)' → '사용자' 폴더를 차례로 두 번씩 눌러 여세요.",
    points: 20, type: "folder-user", category: "files",
    hint: "실제 컴퓨터에서는 '사용자' 자리에 로그인한 이름이 보입니다. 주소로 쓰면 C:\\Users\\이름 입니다.", termKey: "folder",
  },
  {
    id: "folder-documents", title: "문서(내 문서) 폴더의 실제 위치", description: "왼쪽 목록의 '문서' 는 바로 가기입니다. 실제로는 사용자 폴더 안에 있고, 한글이나 엑셀에서 저장하면 보통 이곳에 들어갑니다.",
    instruction: "사용자 폴더 안에 있는 '문서' 폴더를 두 번 눌러 여세요. 주소 줄 아래에 표시되는 실제 위치를 확인하세요.",
    points: 15, type: "folder-documents", category: "files",
    hint: "사용자 폴더가 보이지 않으면 내 PC → 로컬 디스크 (C:) → 사용자 (Users) → 사용자 순서로 먼저 들어가세요.", termKey: "folder",
  },
  {
    id: "folder-programs", title: "프로그램이 설치되는 폴더 보기", description: "설치한 프로그램은 Program Files 폴더에 들어갑니다. 이곳의 파일은 지우거나 옮기지 않고, 내 문서도 여기에 저장하지 않습니다.",
    instruction: "내 PC에서 '로컬 디스크 (C:)' → 'Program Files' 폴더를 차례로 두 번씩 눌러 여세요.",
    points: 15, type: "folder-programs", category: "files",
    hint: "프로그램을 지울 때는 이 폴더에서 지우지 않고, 설정 → 앱에서 '제거' 를 사용합니다.", termKey: "folder",
  },
  {
    id: "zip-compress", title: "여러 파일을 ZIP 하나로 묶기(압축)", description: "파일 여러 개를 메신저나 메일로 보낼 때 하나로 묶으면 한 번에 보낼 수 있고 크기도 줄어듭니다. 묶은 파일 이름은 .zip 으로 끝납니다.",
    instruction: "문서 폴더에서 Ctrl 을 누른 채 파일 두 개 이상을 고르고, 고른 파일 위에서 마우스 오른쪽 버튼 → 'ZIP 파일로 압축' 을 누르세요.",
    points: 20, type: "zip-compress", category: "files",
    hint: "원본 파일은 그대로 남고, 같은 폴더에 .zip 파일이 하나 새로 생깁니다. 실제 Windows 11 에서도 오른쪽 클릭 → 'ZIP 파일로 압축' 입니다.", termKey: "zip",
  },
  {
    id: "zip-extract", title: "받은 ZIP 파일 압축 풀기", description: "메일이나 메신저로 받은 .zip 파일은 그대로 열면 안의 파일을 고치거나 저장할 수 없습니다. 먼저 압축을 풀어 폴더로 만든 다음 씁니다.",
    instruction: "다운로드 폴더의 '받은 공문 첨부.zip' 위에서 마우스 오른쪽 버튼 → '모두 압축 풀기…' 를 누르고, 풀 위치를 확인한 뒤 '압축 풀기' 를 누르세요.",
    points: 20, type: "zip-extract", category: "files",
    hint: "압축 파일을 두 번 누르면 안에 무엇이 들었는지만 볼 수 있습니다. 고쳐 쓰려면 꼭 '모두 압축 풀기' 를 하세요. 다 풀면 같은 이름의 폴더가 생깁니다.", termKey: "zip",
  },
  // Internet
  {
    id: "open-browser", title: "인터넷(Edge) 열기", description: "Edge는 인터넷을 보는 프로그램입니다.",
    instruction: "화면 맨 아래 작업 표시줄에서 Edge 아이콘을 누르세요.",
    points: 10, type: "open-browser", category: "internet",
    hint: "화면 맨 아래 줄에서 파란색과 초록색이 섞인 물결 모양 아이콘을 찾으세요.", termKey: "taskbar",
  },
  {
    id: "type-url", title: "주소로 이동하기", description: "주소창에 주소를 입력하면 그 사이트로 바로 갑니다.",
    instruction: "맨 위의 주소창을 누르고 naver.com 을 입력한 뒤 Enter 를 누르세요.",
    points: 20, type: "type-url", category: "internet",
    hint: "화면 맨 위의 긴 칸이 주소창입니다. 한 번 누른 뒤 입력하세요.", termKey: "url",
  },
  {
    id: "edge-favorite-add", title: "즐겨찾기에 추가하기", description: "자주 가는 사이트를 저장해 두면 주소를 다시 입력하지 않아도 됩니다.",
    instruction: "Edge에서 연습 사이트(예: school.example)를 열고 주소창의 별을 누르세요. 이름과 폴더를 확인한 뒤 저장하세요.",
    points: 20, type: "edge-favorite-add", category: "internet",
    hint: "새 탭이나 검색 결과가 아니라 연습 사이트를 먼저 여세요. 이미 저장했다면 다른 연습 사이트를 추가하셔도 됩니다.", termKey: "url",
  },
  {
    id: "edge-favorite-open", title: "즐겨찾기로 다시 찾아가기", description: "저장해 둔 사이트를 목록에서 골라 엽니다.",
    instruction: "즐겨찾기 목록을 열고 저장한 연습 사이트를 눌러 다시 방문하세요.",
    points: 15, type: "edge-favorite-open", category: "internet",
    hint: "목록이 비어 있으면 school.example 같은 연습 사이트를 열어 별로 먼저 추가하세요.", termKey: "url",
  },
  {
    id: "edge-download-file", title: "파일 내려받기", description: "인터넷의 자료를 내 컴퓨터에 저장하는 것을 내려받기(다운로드)라고 합니다.",
    instruction: "연습 사이트의 ‘안전한 인터넷 사용 안내’ 파일을 내려받고, Edge 다운로드 목록에 파일이 생겼는지 확인하세요.",
    points: 20, type: "edge-download-file", category: "internet",
    hint: "사이트가 보이지 않으면 주소창에 school.example 을 입력하세요. 여기서 받는 파일은 연습용입니다.", termKey: "folder",
  },
  {
    id: "edge-download-reveal", title: "받은 파일이 어디 있는지 찾기", description: "내려받은 파일은 따로 정하지 않으면 '다운로드' 폴더에 들어갑니다.",
    instruction: "Edge 다운로드 목록을 열고 받은 파일의 ‘폴더에 표시’를 누르세요. 파일 탐색기에서 그 파일을 확인하세요.",
    points: 15, type: "edge-download-reveal", category: "internet",
    hint: "다운로드 목록이 비어 있으면 연습 사이트에서 안내 파일을 먼저 내려받으세요. 실제 PC의 다운로드 폴더와는 별개인 연습용 폴더입니다.", termKey: "folder",
  },
  {
    id: "edge-download-move", title: "받은 파일 정리하기", description: "다운로드 폴더에 쌓인 파일을 알맞은 폴더로 옮깁니다.",
    instruction: "파일 탐색기에서 내려받은 파일을 골라 다른 폴더로 옮기세요. 잘라내기 → 문서 등 다른 폴더 → 붙여넣기, 또는 ‘이동’을 사용하세요.",
    points: 25, type: "edge-download-move", category: "internet",
    hint: "받은 파일이 없으면 Edge에서 연습 파일을 먼저 내려받으세요. 같은 폴더 안에 붙여넣는 것은 이동이 아닙니다.", termKey: "folder",
  },
  {
    id: "edge-download-location", title: "내려받는 위치 바꾸기", description: "앞으로 받을 파일이 들어갈 폴더를 직접 정할 수 있습니다.",
    instruction: "Edge 설정의 다운로드에서 저장 위치를 ‘문서’ 등 ‘다운로드’ 가 아닌 다른 폴더로 바꾸세요.",
    points: 20, type: "edge-download-location", category: "internet",
    hint: "위치를 바꿔도 이미 받은 파일은 옮겨지지 않습니다. 이미 문서로 되어 있으면 사진 등 다른 폴더로 바꿔 연습하세요.", termKey: "folder",
  },
  {
    id: "edge-find-text", title: "페이지 안에서 낱말 찾기", description: "긴 글에서 필요한 낱말을 바로 찾습니다.",
    instruction: "안전 안내가 있는 연습 사이트를 열고 Ctrl+F 를 누른 뒤 ‘안전’을 입력하세요. 찾은 결과가 한 개 이상인지 확인하세요.",
    points: 20, type: "edge-find-text", category: "internet",
    hint: "검색 사이트의 검색 칸과 '페이지에서 찾기' 는 다릅니다. 연습 사이트(예: school.example)를 먼저 열고 Ctrl+F 를 누르세요.", termKey: "shortcut",
  },
  {
    id: "edge-restore-tab", title: "닫힌 탭 다시 열기", description: "실수로 닫은 사이트를 되살립니다.",
    instruction: "연습 사이트를 연 탭을 닫은 뒤, 탭 위에서 마우스 오른쪽 버튼을 눌러 ‘닫힌 탭 다시 열기’로 같은 사이트를 되살리세요. 단축키 Ctrl+Shift+T는 화면 아래 단추로 누르세요.",
    points: 20, type: "edge-restore-tab", category: "internet",
    hint: "닫은 탭이 아직 없으면 school.example 을 연 다음 탭의 X 를 누르세요. 창 전체의 X 가 아니라 탭의 X 입니다.", termKey: "shortcut",
  },
  {
    id: "edge-clear-cookies", title: "쿠키 알아보고 지우기", description: "쿠키는 사이트가 내 브라우저에 맡겨 두는 작은 메모입니다. 덕분에 로그인이 유지되지만, 여럿이 쓰는 컴퓨터에서는 다른 사람이 내 계정으로 들어갈 수 있습니다. 사이트가 이상하게 동작할 때도 쿠키를 지우면 해결되는 경우가 많습니다.",
    instruction: "Edge 를 열고 오른쪽 위 … (설정 및 기타) → '검색 데이터 삭제' 를 누르세요. 위쪽 쿠키 개념도를 읽고, '쿠키 및 기타 사이트 데이터' 를 체크한 채 '지금 지우기' 를 누르세요.",
    points: 20, type: "edge-clear-cookies", category: "internet",
    hint: "단축키는 Ctrl+Shift+Delete 입니다. 실제 Chrome 에서도 같은 단축키로 '인터넷 사용 기록 삭제' 창이 열립니다. 쿠키를 지우면 사이트마다 다시 로그인해야 합니다.", termKey: "cookie",
  },
  {
    id: "edge-inprivate", title: "Edge 시크릿 모드(InPrivate) 열기", description: "여럿이 쓰는 컴퓨터에서 내 계정으로 로그인해야 할 때 씁니다. 창을 닫으면 방문 기록과 로그인 정보가 그 컴퓨터에 남지 않습니다. Edge 에서는 이름이 InPrivate 입니다.",
    instruction: "Edge 오른쪽 위의 점 세 개(…) 메뉴를 누르고 '새 InPrivate 창' 을 누르세요. 단축키는 Ctrl+Shift+N 입니다.",
    points: 15, type: "edge-inprivate", category: "internet",
    hint: "시크릿 모드라고 해서 완전히 숨겨지는 것은 아닙니다. 내려받은 파일은 남고, 기관 네트워크 관리자에게는 접속 기록이 보일 수 있습니다.", termKey: "url",
  },
  // Chrome
  {
    id: "chrome-open", title: "Chrome 열기", description: "Chrome 도 Edge 와 같은 인터넷 프로그램입니다. 주소창, 탭, 즐겨찾기(북마크) 쓰는 법이 거의 같습니다. 어떤 사이트는 Chrome 에서만 되는 기능이 있어 둘 다 알아 두면 좋습니다.",
    instruction: "화면 맨 아래 작업 표시줄에서 Chrome 아이콘을 누르세요.",
    points: 10, type: "chrome-open", category: "chrome",
    hint: "빨강, 노랑, 초록이 둘러싼 파란 동그라미 아이콘입니다.", termKey: "taskbar",
  },
  {
    id: "chrome-incognito", title: "Chrome 시크릿 모드 열기", description: "Edge 의 InPrivate 와 같은 기능입니다. 공용 컴퓨터, 다른 사람 컴퓨터에서 메일이나 업무 사이트에 로그인할 때 씁니다.",
    instruction: "Chrome 오른쪽 위의 점 세 개(⋮) 메뉴를 누르고 '새 시크릿 창' 을 누르세요. 단축키는 Ctrl+Shift+N 입니다.",
    points: 15, type: "chrome-incognito", category: "chrome",
    hint: "시크릿 모드에서도 내려받은 파일은 컴퓨터에 남습니다. 공용 컴퓨터에서는 받은 파일을 꼭 지우세요.", termKey: "url",
  },
  {
    id: "chrome-sync", title: "Chrome 로그인과 북마크 동기화", description: "Chrome 에 Google 계정으로 로그인하면 북마크(즐겨찾기), 비밀번호, 확장 프로그램이 계정에 저장됩니다. 컴퓨터를 바꾸거나 다시 설치해도 로그인만 하면 그대로 돌아옵니다. 로그인하지 않으면 그 컴퓨터에만 남습니다.",
    instruction: "Chrome 주소창 오른쪽의 사람 모양(프로필) 단추를 누르고 'Chrome 에 로그인 (연습용 계정)' 을 누르세요.",
    points: 20, type: "chrome-sync", category: "chrome",
    hint: "여럿이 쓰는 컴퓨터에서는 로그인하지 않습니다. 내 북마크와 저장된 비밀번호가 그 컴퓨터에서 보이게 됩니다.", termKey: "url",
    steps: [
      "주소창 오른쪽 끝, 점 세 개(⋮) 바로 왼쪽의 사람 모양 단추를 누릅니다.",
      "'로그인하지 않음' 이라고 나오면 북마크가 이 컴퓨터에만 저장되고 있다는 뜻입니다.",
      "'Chrome 에 로그인 (연습용 계정)' 을 누릅니다. 연습이므로 실제 계정은 묻지 않습니다.",
      "다시 사람 모양 단추를 눌러 계정에 저장되는 정보 목록을 확인합니다.",
    ],
  },
  {
    id: "chrome-extension", title: "웹 스토어에서 확장 프로그램 추가하기", description: "확장 프로그램은 Chrome 에 기능을 덧붙이는 작은 프로그램입니다. 화면 캡처, 번역, AI 도우미 같은 것이 있습니다. Chrome 웹 스토어에서 받으며, 추가할 때 그 프로그램이 볼 수 있는 범위(권한)를 꼭 확인합니다.",
    instruction: "Chrome 메뉴(⋮) → '확장 프로그램 → Chrome 웹 스토어 방문하기' 로 스토어를 열고, 프로그램 하나를 골라 'Chrome에 추가' → '확장 프로그램 추가' 를 누르세요.",
    points: 30, type: "chrome-extension", category: "chrome",
    hint: "시크릿 창에서는 확장 프로그램을 추가할 수 없습니다. 기관 컴퓨터는 조직에서 설치를 막아 두었을 수 있습니다.", termKey: "url",
    steps: [
      "Chrome 오른쪽 위 점 세 개(⋮)를 누르고 '확장 프로그램 → Chrome 웹 스토어 방문하기' 를 누릅니다. 새 탭의 바로가기로 열어도 됩니다.",
      "목록에서 프로그램 하나를 눌러 설명을 읽습니다.",
      "파란색 'Chrome에 추가' 단추를 누릅니다.",
      "확인 창에 나오는 권한을 읽습니다. '모든 웹사이트의 내용을 읽고 바꿀 수 있음' 은 업무 사이트 화면도 볼 수 있다는 뜻입니다.",
      "'확장 프로그램 추가' 를 누릅니다. 주소창 오른쪽에 퍼즐 모양 단추가 생깁니다.",
    ],
  },
  {
    id: "chrome-devmode", title: "확장 프로그램 관리와 개발자 모드", description: "추가한 확장 프로그램을 끄거나 지우는 화면입니다. 이 화면의 '개발자 모드' 는 웹 스토어의 심사를 거치지 않은 프로그램을 폴더에서 직접 넣을 수 있게 하는 스위치입니다. 직접 만든 프로그램을 시험할 때만 켭니다.",
    instruction: "Chrome 메뉴(⋮) → '확장 프로그램 → 확장 프로그램 관리' 를 열고, 오른쪽 위 '개발자 모드' 스위치를 켜서 무엇이 달라지는지 읽어 보세요.",
    points: 25, type: "chrome-devmode", category: "chrome",
    hint: "누군가 전화나 메신저로 개발자 모드를 켜고 파일을 넣으라고 하면 따르지 않습니다. 확인한 뒤에는 스위치를 다시 끄세요.", termKey: "url",
    steps: [
      "Chrome 오른쪽 위 점 세 개(⋮)를 누르고 '확장 프로그램 → 확장 프로그램 관리' 를 누릅니다. 주소창에 chrome://extensions 를 입력해도 됩니다.",
      "추가한 확장 프로그램 목록과 각 프로그램의 사이트 액세스 범위를 확인합니다.",
      "오른쪽 위 '개발자 모드' 스위치를 켭니다.",
      "새로 나타난 단추와 노란 안내문을 읽습니다.",
      "스위치를 다시 눌러 끕니다.",
    ],
  },
  // DevTools and HAR
  {
    id: "chrome-har-jobs", title: "HAR 내려받기 ① 구인공고 (자료가 문서 안에 있는 사이트)", description: "HAR 는 사이트와 내 컴퓨터가 주고받은 내용을 통째로 기록한 파일입니다. 화면에 보이는 목록을 AI 에게 넘겨 표로 정리하게 할 때 쓸 수 있습니다. 로그인한 업무 사이트의 HAR 는 로그인 정보가 들어갈 수 있으므로 외부 AI 에 올리지 않습니다.",
    instruction: "Chrome 에서 '교육청 구인구직 (연습용)' 을 열고, 개발자 도구(F12)의 네트워크 기록을 HAR 파일로 내려받으세요.",
    steps: [
      "Chrome 새 탭의 바로가기에서 '교육청 구인구직 (연습용)' 을 누릅니다.",
      "키보드 맨 윗줄의 F12 를 누릅니다. 화면 아래에 개발자 도구가 열립니다. 메뉴(⋮) → '도구 더보기 → 개발자 도구' 로도 열 수 있습니다.",
      "목록이 비어 있습니다. 개발자 도구는 연 뒤에 오간 내용만 기록하기 때문입니다. 새로 고침(F5 또는 둥근 화살표)을 누릅니다.",
      "요청 목록이 채워집니다. '문서' 를 눌러 걸러 보면 공고 내용이 담긴 한 줄이 보입니다.",
      "'HAR 내보내기 (정리됨)' 을 누릅니다. 다운로드 폴더에 .har 파일이 생깁니다.",
    ],
    points: 30, type: "chrome-har-jobs", category: "devtools",
    hint: "개발자 도구는 연 뒤에 오간 내용만 기록합니다. 목록이 비어 있으면 새로 고침을 먼저 누르세요. 받은 파일은 다운로드 폴더에 있습니다.", termKey: "folder",
  },
  {
    id: "chrome-har-bids", title: "HAR 내려받기 ② 입찰공고 (자료를 따로 받아 오는 사이트)", description: "화면을 먼저 띄우고 목록 자료만 따로 받아 오는 사이트가 많습니다. 이런 사이트는 'Fetch/XHR' 로 걸러 보면 자료가 오간 요청이 한눈에 보입니다.",
    instruction: "Chrome 에서 '교육기관 입찰공고 (연습용)' 을 열고, 'Fetch/XHR' 로 자료 요청을 확인한 뒤 HAR 파일로 내려받으세요.",
    steps: [
      "주소창을 지우고 Enter 를 눌러 새 탭으로 돌아간 뒤, 바로가기에서 '교육기관 입찰공고 (연습용)' 을 누릅니다.",
      "F12 로 개발자 도구를 엽니다. 이미 열려 있으면 그대로 둡니다.",
      "새로 고침(F5)을 눌러 요청 목록을 채웁니다.",
      "'Fetch/XHR' 을 누릅니다. 목록 자료만 따로 받아 온 요청 한 줄이 남습니다.",
      "'HAR 내보내기 (정리됨)' 을 누릅니다.",
    ],
    points: 30, type: "chrome-har-bids", category: "devtools",
    hint: "'정리됨' 은 쿠키와 인증 정보를 뺀 파일이라는 뜻입니다. Chrome 은 기본으로 정리된 파일만 내보냅니다.", termKey: "folder",
  },
  // Settings (volume, wifi)
  {
    id: "volume-control", title: "소리 크기 바꾸기", description: "화상 회의나 동영상 연수를 들을 때 자주 씁니다.",
    instruction: "화면 맨 아래 🔊 아이콘을 누르고, 조절 막대를 50 까지 옮기세요.",
    points: 15, type: "volume-control", category: "settings",
    hint: "작업 표시줄 오른쪽의 🔊 아이콘을 누르면 조절 막대가 나옵니다.", termKey: "volume",
  },
  {
    id: "wifi-on", title: "노트북 Wi-Fi 켜기", description: "노트북에서 와이파이 목록이 안 보이면 Wi-Fi 가 꺼져 있는 경우가 많습니다. 출장지나 회의실에서 인터넷이 안 될 때 가장 먼저 확인할 곳입니다.",
    instruction: "작업 표시줄 오른쪽의 🌐 아이콘을 눌러 빠른 설정을 열고, 꺼져 있는 Wi-Fi 단추를 눌러 켜세요.",
    points: 15, type: "wifi-on", category: "settings",
    hint: "Wi-Fi 단추의 왼쪽 부분을 누르면 켜지고 꺼집니다. 오른쪽 > 를 누르면 와이파이 목록이 나옵니다. 노트북에 따라 키보드 맨 위 줄의 전파 그림 키(Fn 과 함께 누름)로도 켤 수 있습니다.", termKey: "wifi",
  },
  {
    id: "wifi-connect", title: "와이파이 연결하기", description: "선 없이 인터넷에 연결하는 방법입니다.",
    instruction: "🌐 아이콘을 누르고 '우리집 WiFi' 를 고른 뒤, 비밀번호 12345678 을 입력하고 '연결' 을 누르세요.",
    points: 25, type: "wifi-connect", category: "settings",
    hint: "작업 표시줄의 🌐 아이콘을 누르면 와이파이 목록이 나옵니다.", termKey: "wifi",
  },
  {
    id: "hotspot-on", title: "노트북 모바일 핫스팟 켜기", description: "모바일 핫스팟은 노트북의 인터넷을 휴대폰이나 다른 노트북과 함께 쓰는 기능입니다. 노트북이 와이파이에 연결되어 있어야 켤 수 있습니다. 반대로 휴대폰의 핫스팟을 켜고 노트북에서 그 이름을 고르면, 밖에서도 노트북으로 인터넷을 쓸 수 있습니다.",
    instruction: "작업 표시줄 오른쪽의 🌐 아이콘을 눌러 빠른 설정을 열고, '모바일 핫스팟' 단추를 눌러 켜세요. 켜진 뒤 나오는 네트워크 이름과 암호를 읽어 보세요.",
    points: 15, type: "hotspot-on", category: "settings",
    hint: "빠른 설정에 단추가 없으면 설정 → 네트워크 및 인터넷 → 모바일 핫스팟에서 켭니다. 다 쓰면 꼭 끄세요. 켜 두면 배터리가 빨리 닳습니다.", termKey: "wifi",
  },
  {
    id: "power-mode", title: "노트북 전원 모드 바꾸기", description: "전원 모드는 배터리를 오래 쓸지, 속도를 높일지 정하는 설정입니다. '최고의 전력 효율성' 은 배터리를 아끼고, '균형 조정' 은 평소에 쓰며, '최고의 성능' 은 전기를 더 쓰는 대신 빠릅니다. 출장이나 회의처럼 충전기가 없을 때 바꿉니다.",
    instruction: "설정 창에서 시스템 → '전원 & 배터리' 를 열고, 전원 모드를 '최고의 전력 효율성' 으로 바꾸세요.",
    points: 20, type: "power-mode", category: "settings",
    hint: "실제 컴퓨터에서는 시작 → 설정 → 시스템 → 전원 & 배터리 순서입니다.", termKey: "shutdown",
    steps: [
      "설정 창 왼쪽에서 '시스템' 을 누릅니다. 실제 컴퓨터에서는 시작 → 설정으로 엽니다.",
      "'전원 & 배터리' 를 누릅니다.",
      "'전원 모드' 의 세 가지 선택지와 설명을 읽습니다.",
      "'최고의 전력 효율성' 을 고릅니다.",
    ],
  },
  {
    id: "ms-account", title: "Microsoft 계정 만들기", description: "Microsoft 계정은 Windows 로그인, OneDrive, Outlook, 웹용 Word·Excel 을 한 번에 쓰는 열쇠입니다. 새 노트북을 처음 켤 때도 이 계정을 묻습니다.",
    instruction: "설정 창에서 계정 → '사용자 정보' 를 열고, 가입 순서를 읽은 뒤 'Microsoft 계정 만들기 (새 창)' 으로 가입하세요. 다 하면 '가입을 마쳤습니다' 를, 이미 있으면 '이미 계정이 있습니다' 를 고르세요.",
    points: 20, type: "ms-account", category: "settings",
    hint: "가입 창은 진짜 Microsoft 사이트입니다. 연습 화면이 아니라 그 창에서 암호를 정합니다. 학교·교육청 메일로 가입하기 전에는 기관 방침을 확인하세요.", termKey: "account",
    steps: [
      "설정 창 왼쪽에서 '계정' 을 누릅니다.",
      "'사용자 정보' 를 누릅니다.",
      "아래쪽 'Microsoft 계정' 의 가입 순서 네 가지를 읽습니다.",
      "'Microsoft 계정 만들기 (새 창)' 를 눌러 가입합니다.",
      "연습 화면으로 돌아와 '가입을 마쳤습니다' 또는 '이미 계정이 있습니다' 를 고릅니다.",
    ],
  },
  {
    id: "ms-profile", title: "프로필 사진과 이름 바꾸기", description: "프로필 사진과 표시 이름은 로그인 화면, 시작 메뉴, 메일과 메신저에서 나를 알아보게 해 줍니다. 여럿이 쓰는 컴퓨터에서는 내 계정을 고를 때도 도움이 됩니다.",
    instruction: "설정 창에서 계정 → '사용자 정보' 를 열고, 프로필 사진 하나를 고르세요. 표시 이름도 바꿔 보세요.",
    points: 15, type: "ms-profile", category: "settings",
    hint: "실제 Windows 에서는 같은 화면의 '파일 찾아보기' 로 내 사진을 고릅니다.", termKey: "account",
  },
  {
    id: "pc-specs", title: "내 PC 사양 보기", description: "프로세서(CPU), 메모리(RAM), 64비트인지를 확인합니다. 새 프로그램을 설치할 수 있는지 볼 때나, 전산 담당자에게 고장을 알릴 때 필요합니다.",
    instruction: "설정 창에서 시스템 → '정보' 를 열고, '장치 사양' 을 읽은 뒤 옆의 '복사' 를 누르세요.",
    points: 15, type: "pc-specs", category: "settings",
    hint: "실제 컴퓨터에서는 시작 단추를 마우스 오른쪽으로 누르고 '시스템' 을 고르면 같은 화면이 바로 열립니다.", termKey: "specs",
    steps: [
      "설정 창 왼쪽에서 '시스템' 을 누릅니다. 실제 컴퓨터에서는 시작 → 설정으로 엽니다.",
      "목록 맨 아래의 '정보' 를 누릅니다.",
      "'장치 사양' 에서 프로세서, 설치된 RAM, 시스템 종류를 읽습니다.",
      "'장치 사양' 옆의 '복사' 를 누릅니다. 메신저나 문서에 Ctrl+V 로 붙여 넣을 수 있습니다.",
    ],
  },
  {
    id: "windows-version", title: "Windows 버전 확인하기", description: "같은 Windows 11 이라도 버전(예: 24H2, 25H2)에 따라 메뉴와 기능이 다릅니다. 프로그램 설치 안내나 전산 담당자가 '윈도우 버전이 뭐예요?' 하고 물을 때 여기서 확인합니다.",
    instruction: "설정 창에서 시스템 → '정보' 를 열고, 'Windows 사양' 의 에디션과 버전을 읽은 뒤 옆의 '복사' 를 누르세요.",
    points: 15, type: "windows-version", category: "settings",
    hint: "더 빠른 방법: 실제 컴퓨터에서 Win+R 을 누르고 winver 를 입력한 뒤 Enter 를 누르면 버전 창이 뜹니다.", termKey: "specs",
    steps: [
      "설정 창 왼쪽에서 '시스템' 을 누릅니다.",
      "목록 맨 아래의 '정보' 를 누릅니다.",
      "'Windows 사양' 에서 에디션(Home, Pro 등)과 버전을 읽습니다.",
      "'Windows 사양' 옆의 '복사' 를 누릅니다.",
    ],
  },
  {
    id: "sleep", title: "잠깐 자리 비울 때 절전하기", description: "절전은 하던 일을 그대로 둔 채 화면과 전력만 끄는 것입니다. 다시 켜면 열어 둔 창이 그대로 있습니다. 종료는 모든 프로그램을 닫고 완전히 끕니다.",
    instruction: "시작 버튼 → 전원 → '절전' 을 차례로 누르세요.",
    points: 15, type: "sleep", category: "settings",
    hint: "시작 메뉴 오른쪽 아래의 전원 모양 버튼을 누르면 절전, 시스템 종료, 다시 시작이 나옵니다.", termKey: "shutdown",
  },
  {
    id: "shutdown", title: "컴퓨터 끄기", description: "전원 버튼을 길게 누르지 않고 순서대로 끕니다. 저장하지 않은 문서가 있으면 먼저 저장합니다.",
    instruction: "시작 버튼 → 전원 → '시스템 종료' 를 차례로 누르세요.",
    points: 20, type: "shutdown", category: "settings",
    hint: "시작 → 전원 → 시스템 종료 순서입니다.", termKey: "shutdown",
  },
  // Shortcuts
  {
    id: "shortcut-copy", title: "복사하기 Ctrl+C", description: "같은 내용을 다시 입력하지 않고 복사합니다. 글자, 파일, 그림 모두 같은 키입니다.",
    instruction: "한글 창에서 글자를 누른 채 끌어서 고른 뒤, Ctrl 과 C 를 함께 누르세요.",
    points: 15, type: "shortcut-copy", category: "sc-common",
    hint: "글자를 끌어서 파랗게 고른 다음 Ctrl+C 를 누르세요.", termKey: "shortcut",
  },
  {
    id: "shortcut-paste", title: "붙여넣기 Ctrl+V", description: "복사한 내용을 원하는 자리에 넣습니다.",
    instruction: "한글 창에서 문서를 한 번 누른 다음, Ctrl 과 V 를 함께 누르세요.",
    points: 15, type: "shortcut-paste", category: "sc-common",
    hint: "먼저 복사(Ctrl+C)한 내용이 있어야 붙여넣을 수 있습니다.", termKey: "shortcut",
  },
  {
    id: "shortcut-save", title: "저장하기 Ctrl+S", description: "작업 중에 수시로 저장해야 내용을 잃지 않습니다.",
    instruction: "한글 창에서 Ctrl 과 S 를 함께 누르세요.",
    points: 15, type: "shortcut-save", category: "sc-common",
    hint: "가장 자주 쓰는 단축키입니다. 작업 중간에 습관처럼 누르세요.", termKey: "shortcut",
  },
  ...SHORTCUT_QUEST_DEFS.map(d => ({
    id: d.id, title: d.title, description: d.description, instruction: shortcutInstruction(d),
    points: 15, type: d.id, category: d.category, hint: shortcutHint(d), termKey: "shortcut",
  })),
  // AI
  {
    id: "ai-open", title: "AI 도우미 열기", description: "Claude, ChatGPT, Gemini 같은 AI 서비스는 글로 부탁하면 글로 답하는 프로그램입니다. 인터넷 사이트로도, 설치한 프로그램으로도 씁니다. 모양은 서로 거의 같습니다.",
    instruction: "화면 맨 아래 작업 표시줄에서 AI 도우미 아이콘을 누르세요.",
    points: 10, type: "ai-open", category: "ai",
    hint: "주황색 네모 안에 로봇 얼굴이 있는 아이콘입니다.", termKey: "taskbar",
  },
  {
    id: "ai-ask", title: "AI 에게 글로 부탁하기", description: "검색어처럼 낱말만 넣지 않고, 사람에게 부탁하듯 문장으로 적습니다. 무엇을, 어떤 자료로, 어떤 모양으로 원하는지 적을수록 답이 좋아집니다.",
    instruction: "아래쪽 입력 칸에 부탁할 내용을 문장으로 적고 Enter 를 누르세요. 예) 회의 안내 문자를 세 줄로 써 주세요.",
    points: 15, type: "ai-ask", category: "ai",
    hint: "열 글자 이상 적어야 합니다. 줄을 바꾸려면 Shift 를 누른 채 Enter 를 누릅니다.", termKey: "url",
  },
  {
    id: "folder-claude", title: "AI 프로그램이 만든 폴더 찾기 (.claude)", description: "프로그램은 설정과 기록을 내 사용자 폴더 안에 따로 폴더를 만들어 보관합니다. Claude Code 는 C:\\Users\\내이름\\.claude 폴더를 씁니다. 이름이 점(.)으로 시작하는 폴더는 프로그램이 쓰는 폴더라는 뜻입니다.",
    instruction: "파일 탐색기에서 내 PC → 로컬 디스크 (C:) → 사용자 (Users) → 사용자 → '.claude' 폴더를 차례로 두 번씩 눌러 여세요.",
    points: 20, type: "folder-claude", category: "ai",
    hint: "이 폴더 안의 파일은 지우거나 남에게 보내지 않습니다. 로그인 정보가 들어 있는 파일이 있습니다.", termKey: "folder",
    steps: [
      "파일 탐색기 왼쪽이나 가운데에서 '로컬 디스크 (C:)' 를 두 번 눌러 엽니다.",
      "'사용자 (Users)' 를 두 번 눌러 엽니다.",
      "내 이름으로 된 폴더(이 연습에서는 '사용자')를 두 번 눌러 엽니다.",
      "문서, 다운로드와 나란히 있는 '.claude' 폴더를 두 번 눌러 엽니다.",
      "노란 안내문에서 이 폴더에 무엇이 들어 있는지 읽습니다.",
    ],
  },
  {
    id: "ai-attach-har", title: "HAR 파일을 첨부해 표로 정리시키기", description: "3단계에서 내려받은 HAR 파일을 AI 에게 넘겨 공고 목록을 표로 만들게 합니다. 화면을 보고 손으로 옮겨 적던 일을 이렇게 줄일 수 있습니다. 공개된 사이트의 HAR 만 넣습니다.",
    instruction: "AI 도우미에서 종이 클립 단추로 다운로드 폴더의 .har 파일을 첨부하고, '공고 목록을 표로 정리해 주세요' 라고 적어 보내세요.",
    points: 30, type: "ai-attach-har", category: "ai",
    hint: "파일 고르기 창에 .har 파일이 없으면 '연습용 HAR 파일 받아 두기' 를 누르세요.", termKey: "folder",
    steps: [
      "입력 칸 왼쪽의 종이 클립 단추를 누릅니다.",
      "목록에서 이름이 .har 로 끝나는 파일을 누릅니다. 없으면 '연습용 HAR 파일 받아 두기' 를 먼저 누릅니다.",
      "입력 칸 위에 파일 이름이 붙은 것을 확인합니다.",
      "'공고 목록을 마감일 순서로 표로 정리해 주세요' 처럼 부탁할 말을 적습니다.",
      "Enter 를 눌러 보내고, 답으로 나온 표의 건수가 원래 화면과 같은지 확인합니다.",
    ],
  },
  {
    id: "ai-data-check", title: "AI 에 넣어도 되는 자료 가려내기", description: "AI 서비스에 넣은 자료는 기관 밖으로 나갑니다. 개인정보, 비공개 문서, 로그인한 업무 화면의 기록은 넣지 않습니다. 넣기 전에 한 번 멈추고 확인하는 습관이 가장 중요합니다.",
    instruction: "AI 도우미 창 위쪽의 '자료 넣기 전 확인' 을 누르고, 다섯 가지 자료를 넣어도 되는지 고른 뒤 '확인' 을 누르세요.",
    points: 30, type: "ai-data-check", category: "ai",
    hint: "틀린 항목은 빨간 테두리로 표시됩니다. 설명을 읽고 다시 고른 뒤 '확인' 을 누르세요. 소속 기관의 보안 지침이 이 연습보다 먼저입니다.", termKey: "folder",
  },
  {
    id: "ai-ready-check", title: "AI 에 맡기기 전 다섯 가지 점검", description: "모든 일을 AI 에 맡길 수 있는 것은 아닙니다. 결과물이 분명하고, 자료에 문제가 없고, 내가 결과를 확인할 수 있는 일부터 작게 시작합니다.",
    instruction: "AI 도우미 창 위쪽의 '맡기기 전 점검' 을 누르고, 내 업무 하나를 떠올리며 다섯 물음에 모두 답하세요.",
    points: 20, type: "ai-ready-check", category: "ai",
    hint: "정답은 없습니다. 다섯 물음에 모두 답하면 됩니다.", termKey: "folder",
  },
  {
    id: "ai-github-signup", title: "GitHub 가입하기 (Claude Code 준비)", description: "GitHub 는 파일과 작업 기록을 인터넷에 보관하는 서비스입니다. Claude Code 로 작업한 내용을 보관하고 이어서 쓰려면 GitHub 계정이 있어야 합니다. 가입은 무료입니다.",
    instruction: "AI 도우미 창 위쪽의 'GitHub 가입' 을 누르고, 'GitHub 가입 화면 열기' 로 실제 사이트에서 가입한 뒤 돌아와 '가입을 마쳤습니다' 를 고르세요. 이미 가입했다면 바로 고르면 됩니다.",
    points: 20, type: "ai-github-signup", category: "ai",
    hint: "Google 계정이 있으면 'Continue with Google' 로 가입하는 것이 가장 쉽습니다. 비밀번호를 새로 만들지 않아도 됩니다.", termKey: "url",
    steps: [
      "AI 도우미 창 위쪽의 'GitHub 가입' 을 누릅니다.",
      "'GitHub 가입 화면 열기' 를 누릅니다. 실제 브라우저의 새 탭에 github.com 이 열립니다.",
      "'Continue with Google' 을 누르고 평소 쓰는 Google 계정을 고릅니다.",
      "화면 안내에 따라 사용자 이름(영문 아이디)을 정하고 가입을 마칩니다.",
      "이 화면으로 돌아와 '가입을 마쳤습니다' 를 고릅니다.",
    ],
  },
];

// at: member whose list position the merged task takes (default: first member).
const MERGED_QUESTS: { id: string; title: string; description: string; members: string[]; at?: string; category?: QuestCategory }[] = [
  { id: "m-start-search", title: "시작 메뉴에서 프로그램 찾기", description: "프로그램 위치를 몰라도 시작 메뉴에서 이름으로 찾을 수 있습니다.", members: ["start-menu", "start-search"] },
  { id: "m-doc-folder", title: "공문 보관 폴더 만들고 파일 넣기", description: "오른쪽 버튼 메뉴로 폴더를 만들고, 이름을 붙이고, 파일을 끌어다 넣습니다.", members: ["right-click", "create-file", "rename-folder", "drag-drop"] },
  { id: "m-select", title: "파일 여러 개 고르기", description: "Ctrl 은 하나씩 골라 담고, Shift 는 처음부터 끝까지 이어서 고릅니다.", members: ["multi-select", "shift-select"] },
  { id: "m-delete", title: "지우기와 바로 지우기", description: "Delete 는 휴지통으로 보내고, Shift+Delete 는 휴지통을 거치지 않고 바로 지웁니다.", members: ["delete-file", "permanent-delete"], at: "permanent-delete" },
  { id: "m-folders", title: "내 PC 주요 폴더 둘러보기", description: "내 PC 를 열고 사용자, 문서, 프로그램 폴더가 어디 있는지 확인합니다.", members: ["open-mypc", "folder-user", "folder-documents", "folder-programs"], at: "folder-user", category: "files" },
  { id: "m-zip", title: "첨부파일 묶고 풀기(ZIP)", description: "여러 파일을 ZIP 하나로 묶고, 받은 ZIP 파일을 풉니다.", members: ["zip-compress", "zip-extract"] },
  { id: "m-edge-go", title: "Edge 로 사이트 찾아가기", description: "Edge 를 열고 주소창에 주소를 넣어 사이트로 갑니다.", members: ["open-browser", "type-url"] },
  { id: "m-favorite", title: "자주 가는 사이트 등록하기", description: "즐겨찾기에 넣어 두면 주소를 다시 입력하지 않아도 됩니다.", members: ["edge-favorite-add", "edge-favorite-open"] },
  { id: "m-download", title: "받은 파일 찾아 정리하기", description: "파일을 내려받고, 저장된 폴더를 찾아, 알맞은 폴더로 옮깁니다.", members: ["edge-download-file", "edge-download-reveal", "edge-download-move"] },
  { id: "m-private", title: "기록 남기지 않고 쓰기", description: "쿠키를 지우고, 기록이 남지 않는 InPrivate 창을 엽니다.", members: ["edge-clear-cookies", "edge-inprivate"] },
  { id: "m-extension", title: "확장 프로그램 설치하기", description: "Chrome 에 확장 프로그램을 넣고, 직접 받은 확장을 쓰기 위한 개발자 모드를 켭니다.", members: ["chrome-extension", "chrome-devmode"] },
  { id: "m-har", title: "HAR 파일 저장하기", description: "자료가 화면 안에 있는 사이트와, 자료를 따로 받아 오는 사이트에서 각각 HAR 를 저장합니다.", members: ["chrome-har-jobs", "chrome-har-bids"] },
  { id: "m-network", title: "인터넷 연결하기", description: "Wi-Fi 를 켜고 와이파이에 연결한 뒤, 필요할 때 휴대폰처럼 핫스팟을 켭니다.", members: ["wifi-on", "wifi-connect", "hotspot-on"] },
  { id: "m-pc-info", title: "내 PC 정보 복사하기", description: "장치 사양과 Windows 버전을 복사해 두면 문의할 때 바로 붙여 넣을 수 있습니다.", members: ["pc-specs", "windows-version"] },
  { id: "m-power", title: "컴퓨터 쉬게 하고 끄기", description: "잠깐 자리를 비울 때는 절전, 퇴근할 때는 종료합니다.", members: ["sleep", "shutdown"] },
  { id: "m-ms-account", title: "Microsoft 계정 준비하기", description: "Microsoft 계정을 만들고 프로필 사진을 정합니다.", members: ["ms-account", "ms-profile"] },
  { id: "m-copy-paste", title: "복사, 붙여넣기, 저장 Ctrl+C·V·S", description: "가장 자주 쓰는 단축키 셋을 이어서 씁니다.", members: ["shortcut-copy", "shortcut-paste", "shortcut-save"] },
  { id: "m-window-keys", title: "창 오가기 단축키", description: "열린 창 바꾸기, 바탕 화면 보기, 탐색기 열기, 새 데스크톱 열기를 이어서 해 봅니다.", members: ["sc-alt-tab", "sc-win-d", "sc-win-e", "sc-new-desktop"] },
  { id: "m-ai-start", title: "AI 도우미에게 처음 부탁하기", description: "AI 도우미를 열고 사람에게 부탁하듯 문장으로 적습니다.", members: ["ai-open", "ai-ask"] },
  { id: "m-ai-check", title: "AI 에 맡기기 전 확인하기", description: "넣어도 되는 자료를 가려내고, 맡기기 전 다섯 가지를 점검합니다.", members: ["ai-data-check", "ai-ready-check"] },
  { id: "m-xl-jump", title: "긴 표 끝까지 가고 고르기", description: "Ctrl+↓ 로 끝까지 가고, Ctrl+Shift+↓ 로 끝까지 한 번에 고릅니다.", members: ["sc-xl-jump", "sc-xl-range"] },
  { id: "m-hw-shape", title: "글자와 문단 모양 바꾸기", description: "Alt+L 로 글자 모양, Alt+T 로 문단 모양 창을 엽니다.", members: ["sc-hw-char", "sc-hw-para"] },
];

export const MERGED_MEMBERS: Record<string, string[]> = Object.fromEntries(MERGED_QUESTS.map(m => [m.id, m.members]));

function buildQuests(): Omit<Quest, "completed" | "starsEarned">[] {
  const byId = new Map(QUEST_POOL.map(q => [q.id, q]));
  const owner = new Map<string, (typeof MERGED_QUESTS)[number]>();
  for (const m of MERGED_QUESTS) for (const id of m.members) {
    if (!byId.has(id) || owner.has(id)) throw new Error(`merged quest member: ${id}`);
    owner.set(id, m);
  }
  const out: Omit<Quest, "completed" | "starsEarned">[] = [];
  for (const q of QUEST_POOL) {
    const m = owner.get(q.id);
    if (!m) { out.push(q); continue; }
    if ((m.at ?? m.members[0]) !== q.id) continue;
    const parts = m.members.map(id => byId.get(id)!);
    const first = parts[0];
    out.push({
      ...first, id: m.id, title: m.title, description: m.description, category: m.category ?? first.category,
      points: parts.reduce((sum, p) => sum + p.points, 0),
      chain: parts.map(p => ({ id: p.id, type: p.type, title: p.title, instruction: p.instruction, hint: p.hint, termKey: p.termKey, steps: p.steps })),
    });
  }
  return out;
}

export const QUESTS = buildQuests();
