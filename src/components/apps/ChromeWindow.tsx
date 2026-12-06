import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCw, MoreVertical, Download, CircleDot, Ban, X, EyeOff, Puzzle, UserRound } from "lucide-react";
import WindowFrame from "./WindowFrame";
import { useQuestEmit } from "@/features/quests/useQuestEngine";
import { downloadPracticeFile } from "@/lib/browserPractice";
import { HAR_SOURCES, buildHar, harSourceForHost, requestsFor, type HarRequestRow } from "@/lib/harSources";

interface ChromeWindowProps { onClose: () => void; onMinimize?: () => void }

type Filter = "전체" | "Fetch/XHR" | "문서";
const NEW_TAB = "chrome://newtab";
const STORE_HOST = "chromewebstore.google.com";
const STORE = `https://${STORE_HOST}`;
const EXT_PAGE = "chrome://extensions";
const PRACTICE_ACCOUNT = "practice@example.com";

interface StoreItem { id: string; name: string; summary: string; access: string }
const STORE_ITEMS: StoreItem[] = [
  { id: "capture", name: "화면 전체 캡처 도우미 (연습용)", summary: "긴 웹 페이지를 처음부터 끝까지 그림 한 장으로 저장합니다.", access: "방문하는 모든 웹사이트의 내용을 읽고 바꿀 수 있음" },
  { id: "reader", name: "글자 크게 보기 (연습용)", summary: "웹 페이지의 글자를 읽기 편한 크기로 키웁니다.", access: "지금 보고 있는 사이트의 내용을 읽고 바꿀 수 있음" },
  { id: "translate", name: "낱말 뜻풀이 (연습용)", summary: "모르는 낱말을 끌어서 고르면 뜻을 보여 줍니다.", access: "방문하는 모든 웹사이트의 내용을 읽고 바꿀 수 있음" },
];
const SAVED_TO_ACCOUNT = ["북마크", "읽기 목록", "비밀번호", "결제 정보", "확장 프로그램", "설정"];

export const ChromeIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
    <circle cx="12" cy="12" r="11" fill="#e8eaed" />
    <path d="M12 1a11 11 0 0 1 9.5 5.5H12a5.5 5.5 0 0 0-4.8 2.8L3.3 5A11 11 0 0 1 12 1z" fill="#d93025" />
    <path d="M21.5 6.5A11 11 0 0 1 12.6 23l4.2-8.2a5.5 5.5 0 0 0 0-5.3l-.3-.5h5z" fill="#f9ab00" />
    <path d="M12.6 23A11 11 0 0 1 3.3 5l3.9 6.8a5.5 5.5 0 0 0 7 5.4z" fill="#1e8e3e" />
    <circle cx="12" cy="12" r="4.2" fill="#1a73e8" stroke="#fff" strokeWidth="1.2" />
  </svg>
);

const hostOf = (value: string) => value.trim().replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();

const ChromeWindow = ({ onClose, onMinimize }: ChromeWindowProps) => {
  const emit = useQuestEmit();
  const [url, setUrl] = useState(NEW_TAB);
  const [address, setAddress] = useState("");
  const [incognito, setIncognito] = useState(false);
  const [menu, setMenu] = useState(false);
  const [devtools, setDevtools] = useState(false);
  const [requests, setRequests] = useState<HarRequestRow[]>([]);
  const [filter, setFilter] = useState<Filter>("전체");
  const [notice, setNotice] = useState("");
  const [profile, setProfile] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [detail, setDetail] = useState<StoreItem | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [installed, setInstalled] = useState<string[]>([]);
  const [devMode, setDevMode] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const devtoolsRef = useRef(devtools); devtoolsRef.current = devtools;

  const store = url === STORE;
  const extPage = url === EXT_PAGE;
  const special = store || extPage;
  const source = url === NEW_TAB || special ? undefined : harSourceForHost(hostOf(url));
  const shown = requests.filter(r => filter === "전체" || r.kind === filter);

  useEffect(() => { wrapper.current?.focus(); }, []);

  const load = (target: string) => {
    setMenu(false); setProfile(false); setDetail(null); setConfirming(false);
    if (hostOf(target) === STORE_HOST) { setNotice(""); setUrl(STORE); setAddress(STORE_HOST); setRequests([]); return; }
    if (target.trim().toLowerCase() === EXT_PAGE) { setNotice(""); setUrl(EXT_PAGE); setAddress(EXT_PAGE); setRequests([]); return; }
    const next = target === NEW_TAB ? undefined : harSourceForHost(hostOf(target));
    if (target !== NEW_TAB && !next) { setNotice("이 연습에서는 새 탭의 바로가기에 있는 사이트만 열 수 있습니다."); return; }
    setNotice("");
    setUrl(next ? `https://${next.host}${next.path}` : NEW_TAB);
    setAddress(next ? `${next.host}${next.path}` : "");
    setRequests(next && devtoolsRef.current ? requestsFor(next) : []);
  };
  const reload = () => {
    if (!source) return;
    setRequests(devtools ? requestsFor(source) : []);
    setNotice(devtools ? "페이지를 다시 불러왔습니다. 오간 요청이 아래 목록에 기록되었습니다." : "페이지를 다시 불러왔습니다.");
  };
  const openIncognito = () => {
    setIncognito(true); setMenu(false); setUrl(NEW_TAB); setAddress(""); setRequests([]);
    emit({ type: "BROWSER_PRIVATE_OPENED", browser: "chrome" });
  };
  const signIn = () => {
    if (incognito) { setNotice("시크릿 창에서는 Chrome 에 로그인해 정보를 계정에 저장할 수 없습니다. 일반 창에서 하세요."); return; }
    setSignedIn(true);
    setNotice("연습용 계정으로 로그인했습니다. 이제 북마크가 이 컴퓨터가 아니라 계정에 저장됩니다.");
    emit({ type: "CHROME_SIGNED_IN", account: PRACTICE_ACCOUNT });
  };
  const requestInstall = () => {
    if (incognito) { setNotice("시크릿 모드에서는 확장 프로그램을 추가할 수 없습니다. 일반 창에서 하세요."); return; }
    setConfirming(true);
  };
  const install = () => {
    if (!detail) return;
    setInstalled(list => list.includes(detail.id) ? list : [...list, detail.id]);
    setConfirming(false);
    setNotice(`'${detail.name}' 을(를) Chrome 에 추가했습니다. 주소창 오른쪽 퍼즐 모양 단추에서 쓸 수 있습니다.`);
    emit({ type: "EXTENSION_INSTALLED", extension: detail.id });
  };
  const toggleDevMode = () => {
    const next = !devMode;
    setDevMode(next);
    emit({ type: "EXTENSION_DEV_MODE", on: next });
  };
  const toggleDevtools = () => { setMenu(false); setDevtools(v => !v); };
  const exportHar = () => {
    if (!source || !requests.length) return;
    const name = `${source.host}.har`;
    try {
      downloadPracticeFile(name, buildHar(source, requests));
      setNotice(`${name} 파일을 다운로드 폴더에 저장했습니다. 쿠키와 인증 정보는 빠진 '정리됨' 파일입니다.`);
      emit({ type: "HAR_EXPORTED", source: source.id, sanitized: true, entries: requests.length });
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "파일을 저장하지 못했습니다.");
    }
  };

  const bar = incognito ? "bg-[#35363a] text-slate-100" : "bg-[#f1f3f4] text-slate-800";
  const chip = (active: boolean) => `rounded px-2 py-1 border ${active ? "bg-blue-100 border-blue-400 text-blue-900" : "bg-white border-slate-200 hover:bg-slate-100"}`;

  return (
    <WindowFrame title={`${source ? source.title : store ? "Chrome 웹 스토어" : extPage ? "확장 프로그램" : incognito ? "새 시크릿 탭" : "새 탭"} - Chrome`} icon={<ChromeIcon />} onClose={onClose} onMinimize={onMinimize}>
      <div
        ref={wrapper}
        tabIndex={-1}
        className="relative flex h-full min-h-0 flex-col bg-white text-xs text-slate-800 outline-none"
        onKeyDown={e => {
          if (e.key === "F12") { e.preventDefault(); toggleDevtools(); }
          else if (e.key === "F5" || (e.ctrlKey && e.code === "KeyR")) { e.preventDefault(); reload(); }
          else if (e.ctrlKey && e.shiftKey && e.code === "KeyN") { e.preventDefault(); openIncognito(); }
          else if (e.key === "Escape") { setMenu(false); setProfile(false); setConfirming(false); }
        }}
      >
        <div className={`flex items-center gap-1 px-2 py-1.5 shrink-0 ${bar}`}>
          <button type="button" aria-label="뒤로" className="rounded p-1.5 opacity-40" disabled><ChevronLeft size={15} /></button>
          <button type="button" aria-label="앞으로" className="rounded p-1.5 opacity-40" disabled><ChevronRight size={15} /></button>
          <button type="button" aria-label="새로 고침" title="새로 고침 (F5)" className="rounded p-1.5 hover:bg-black/10" onClick={reload}><RotateCw size={14} /></button>
          <form className="flex-1 min-w-0" onSubmit={e => { e.preventDefault(); load(address || NEW_TAB); }}>
            <input aria-label="Chrome 주소창" value={address} onChange={e => setAddress(e.target.value)} placeholder="주소를 입력하세요" className="w-full rounded-full border border-slate-300 bg-white px-3 py-1.5 text-slate-900 outline-none focus:border-blue-500" />
          </form>
          {incognito && <span className="flex items-center gap-1 rounded-full bg-black/40 px-2 py-1 text-[11px]"><EyeOff size={13} />시크릿 모드</span>}
          {installed.length > 0 && <button type="button" aria-label="확장 프로그램" title="확장 프로그램" className="rounded p-1.5 hover:bg-black/10" onClick={() => load(EXT_PAGE)}><Puzzle size={15} /></button>}
          <button type="button" aria-label="프로필" aria-expanded={profile} title={signedIn ? PRACTICE_ACCOUNT : "프로필"} className={`rounded-full p-1.5 hover:bg-black/10 ${signedIn ? "bg-blue-600 text-white hover:bg-blue-700" : ""}`} onClick={() => { setMenu(false); setProfile(v => !v); }}><UserRound size={15} /></button>
          <button type="button" aria-label="Chrome 맞춤설정 및 제어" aria-expanded={menu} className="rounded p-1.5 hover:bg-black/10" onClick={() => { setProfile(false); setMenu(v => !v); }}><MoreVertical size={15} /></button>
        </div>
        {menu && (
          <div role="menu" className="absolute right-2 top-10 z-30 w-60 rounded-lg border border-slate-200 bg-white p-1 text-slate-800 shadow-xl">
            <button type="button" role="menuitem" className="flex w-full justify-between rounded px-3 py-2 hover:bg-slate-100" onClick={openIncognito}>새 시크릿 창<span className="text-slate-400">Ctrl+Shift+N</span></button>
            <button type="button" role="menuitem" className="flex w-full justify-between rounded px-3 py-2 hover:bg-slate-100" onClick={() => load(EXT_PAGE)}>확장 프로그램 → 확장 프로그램 관리</button>
            <button type="button" role="menuitem" className="flex w-full justify-between rounded px-3 py-2 hover:bg-slate-100" onClick={() => load(STORE)}>확장 프로그램 → Chrome 웹 스토어 방문하기</button>
            <button type="button" role="menuitem" className="flex w-full justify-between rounded px-3 py-2 hover:bg-slate-100" onClick={toggleDevtools}>도구 더보기 → 개발자 도구<span className="text-slate-400">F12</span></button>
          </div>
        )}
        {profile && (
          <div role="dialog" aria-label="프로필" className="absolute right-10 top-10 z-30 w-72 rounded-lg border border-slate-200 bg-white p-3 leading-relaxed text-slate-800 shadow-xl">
            {signedIn ? (
              <>
                <p className="text-sm font-semibold">{PRACTICE_ACCOUNT}</p>
                <p className="mt-1 text-slate-600">로그인한 상태입니다. 아래 정보가 계정에 저장되어, 같은 계정으로 로그인한 다른 컴퓨터와 휴대전화에서도 보입니다.</p>
                <ul className="mt-2 flex flex-wrap gap-1">{SAVED_TO_ACCOUNT.map(v => <li key={v} className="rounded-full bg-blue-50 px-2 py-0.5 text-blue-900">{v}</li>)}</ul>
                <p className="mt-2 rounded bg-amber-50 p-2 text-amber-900">여럿이 쓰는 컴퓨터에서는 로그인하지 않습니다. 로그인했다면 자리를 뜨기 전에 꼭 로그아웃합니다. 내 북마크와 저장된 비밀번호가 그 컴퓨터에서 보이기 때문입니다.</p>
                <button type="button" className="mt-2 w-full rounded border border-slate-300 px-3 py-2 hover:bg-slate-100" onClick={() => { setSignedIn(false); setNotice("로그아웃했습니다. 이제 북마크는 이 컴퓨터에만 저장됩니다."); }}>Chrome 에서 로그아웃</button>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold">로그인하지 않음</p>
                <p className="mt-1 text-slate-600">지금은 북마크가 이 컴퓨터에만 저장됩니다. 컴퓨터를 바꾸거나 다시 설치하면 사라집니다.</p>
                <p className="mt-2 text-slate-600">Google 계정으로 로그인하면 북마크, 비밀번호 등이 계정에 저장되어 다른 기기에서도 그대로 쓸 수 있습니다.</p>
                <button type="button" className="mt-2 w-full rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-700" onClick={signIn}>Chrome 에 로그인 (연습용 계정)</button>
                <p className="mt-2 text-[11px] text-slate-500">연습이므로 실제 계정과 비밀번호를 묻지 않습니다. 실제로는 Google 계정 주소와 비밀번호를 입력합니다.</p>
              </>
            )}
          </div>
        )}
        {notice && <div role="status" className="flex shrink-0 justify-between gap-2 bg-blue-50 px-3 py-2 text-blue-900">{notice}<button type="button" aria-label="메시지 닫기" onClick={() => setNotice("")}><X size={14} /></button></div>}

        <div className="min-h-0 flex-1 overflow-auto p-4">
          {incognito && !source && (
            <div className="mx-auto mb-4 max-w-xl rounded-xl bg-[#35363a] p-4 leading-relaxed text-slate-100">
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold"><EyeOff size={16} />시크릿 모드로 전환했습니다</p>
              <p>창을 닫으면 방문 기록, 쿠키, 양식에 입력한 내용이 이 컴퓨터에 남지 않습니다. 여럿이 쓰는 컴퓨터에서 내 계정으로 로그인해야 할 때 씁니다.</p>
              <p className="mt-2 text-amber-200">내려받은 파일과 새로 만든 북마크는 그대로 남습니다. 방문한 사이트, 기관 네트워크 관리자, 인터넷 회사에는 활동이 보일 수 있습니다.</p>
            </div>
          )}
          {store ? (
            <div className="mx-auto max-w-xl">
              <p className="mb-3 rounded bg-slate-100 p-2 leading-relaxed text-slate-600">연습용으로 만든 가상 스토어입니다. 확장 프로그램 이름과 내용은 꾸며 낸 것입니다. 실제 주소는 chromewebstore.google.com 입니다.</p>
              {!detail ? (
                <>
                  <h2 className="mb-2 text-base font-semibold">Chrome 웹 스토어</h2>
                  <div className="grid gap-2">
                    {STORE_ITEMS.map(item => (
                      <button key={item.id} type="button" className="flex items-start gap-3 rounded-xl border border-slate-200 p-3 text-left hover:border-blue-400 hover:bg-blue-50" onClick={() => setDetail(item)}>
                        <Puzzle size={22} className="mt-0.5 shrink-0 text-blue-600" />
                        <span><span className="block text-sm font-semibold">{item.name}</span><span className="mt-0.5 block text-slate-600">{item.summary}</span></span>
                        {installed.includes(item.id) && <span className="ml-auto shrink-0 rounded-full bg-green-100 px-2 py-0.5 text-green-800">추가됨</span>}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <button type="button" className="mb-2 text-blue-700 hover:underline" onClick={() => { setDetail(null); setConfirming(false); }}>← 목록으로</button>
                  <div className="flex flex-wrap items-start gap-3">
                    <Puzzle size={34} className="shrink-0 text-blue-600" />
                    <div className="min-w-0 flex-1"><h2 className="text-base font-semibold">{detail.name}</h2><p className="mt-1 leading-relaxed text-slate-600">{detail.summary}</p></div>
                    {installed.includes(detail.id)
                      ? <span className="rounded-full bg-green-100 px-3 py-2 text-green-800">Chrome 에 추가됨</span>
                      : <button type="button" className="rounded-full bg-blue-600 px-4 py-2 text-white hover:bg-blue-700" onClick={requestInstall}>Chrome에 추가</button>}
                  </div>
                  <p className="mt-3 rounded bg-amber-50 p-2 leading-relaxed text-amber-900">누르기 전에 만든 곳, 사용자 수, 평가를 살펴보세요. 믿을 수 있는 확장 프로그램만 추가합니다. 기관 컴퓨터에서는 조직에서 설치를 막아 두었을 수 있습니다.</p>
                </>
              )}
            </div>
          ) : extPage ? (
            <div className="mx-auto max-w-xl">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold">확장 프로그램</h2>
                <label className="flex items-center gap-2">개발자 모드
                  <button type="button" role="switch" aria-label="개발자 모드" aria-checked={devMode} className={`relative h-5 w-9 rounded-full transition ${devMode ? "bg-blue-600" : "bg-slate-300"}`} onClick={toggleDevMode}>
                    <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${devMode ? "left-[18px]" : "left-0.5"}`} />
                  </button>
                </label>
              </div>
              {devMode && (
                <div className="mb-3 rounded-lg border border-amber-300 bg-amber-50 p-3 leading-relaxed text-amber-900">
                  <div className="mb-2 flex flex-wrap gap-1.5">{["압축 해제된 확장 프로그램 로드", "확장 프로그램 압축", "업데이트"].map(v => <span key={v} className="rounded border border-amber-400 bg-white px-2 py-1">{v}</span>)}</div>
                  <p>개발자 모드를 켜면 위 단추가 나타납니다. 웹 스토어의 심사를 거치지 않은 프로그램을 내 컴퓨터의 폴더에서 바로 넣을 수 있게 됩니다.</p>
                  <p className="mt-1">직접 만든 확장 프로그램을 시험할 때만 켭니다. 전화나 메신저로 누군가 "개발자 모드를 켜고 이 파일을 넣으라"고 하면 따르지 않습니다. 다 쓴 뒤에는 다시 끕니다.</p>
                </div>
              )}
              {installed.length === 0 ? <p className="leading-relaxed text-slate-500">추가한 확장 프로그램이 없습니다. 메뉴(⋮) → 확장 프로그램 → Chrome 웹 스토어 방문하기 에서 추가할 수 있습니다.</p> : (
                <ul className="grid gap-2">{STORE_ITEMS.filter(i => installed.includes(i.id)).map(item => (
                  <li key={item.id} className="rounded-xl border border-slate-200 p-3">
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="mt-0.5 text-slate-600">{item.summary}</p>
                    <p className="mt-1 text-[11px] text-slate-500">사이트 액세스: {item.access}</p>
                    <button type="button" className="mt-2 rounded border border-slate-300 px-3 py-1.5 hover:bg-slate-100" onClick={() => setInstalled(list => list.filter(id => id !== item.id))}>삭제</button>
                  </li>
                ))}</ul>
              )}
            </div>
          ) : !source ? (
            <div className="mx-auto max-w-xl">
              <h2 className="mb-3 text-sm text-slate-600">바로가기</h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {HAR_SOURCES.map(s => (
                  <button key={s.id} type="button" className="rounded-xl border border-slate-200 p-3 text-left hover:border-blue-400 hover:bg-blue-50" onClick={() => load(s.host)}>
                    <span className="block text-sm font-semibold">{s.siteName}</span>
                    <span className="mt-1 block font-mono text-[11px] text-slate-500">{s.host}</span>
                  </button>
                ))}
                <button type="button" className="rounded-xl border border-slate-200 p-3 text-left hover:border-blue-400 hover:bg-blue-50" onClick={() => load(STORE)}>
                  <span className="block text-sm font-semibold">Chrome 웹 스토어 (연습용)</span>
                  <span className="mt-1 block font-mono text-[11px] text-slate-500">{STORE_HOST}</span>
                </button>
              </div>
              <p className="mt-4 leading-relaxed text-slate-500">공고 사이트는 연습용으로 만든 가상 사이트이며, 학교 이름과 공고 내용은 꾸며 낸 것입니다.</p>
            </div>
          ) : (
            <article>
              <p className="mb-1 text-[11px] text-slate-500">{source.siteName}</p>
              <h2 className="mb-3 text-base font-semibold">{source.title}</h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] border-collapse">
                  <thead><tr>{source.columns.map(c => <th key={c} className="border border-slate-200 bg-slate-50 px-2 py-1.5 text-left">{c}</th>)}</tr></thead>
                  <tbody>{source.rows.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i} className="border border-slate-200 px-2 py-1.5">{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
            </article>
          )}
        </div>

        {confirming && detail && (
          <div role="alertdialog" aria-label="확장 프로그램 추가 확인" className="absolute left-1/2 top-12 z-40 w-[min(92%,380px)] -translate-x-1/2 rounded-xl border border-slate-300 bg-white p-4 leading-relaxed shadow-2xl">
            <p className="text-sm font-semibold">'{detail.name}' 을(를) 추가하시겠습니까?</p>
            <p className="mt-2 text-slate-600">다음 권한을 갖게 됩니다.</p>
            <p className="mt-1 rounded bg-slate-100 p-2">{detail.access}</p>
            <p className="mt-2 text-[11px] text-slate-500">이 권한이 프로그램이 하는 일에 비해 지나치게 넓다면 추가하지 않는 편이 안전합니다.</p>
            <div className="mt-3 flex justify-end gap-2">
              <button type="button" className="rounded border border-slate-300 px-3 py-2 hover:bg-slate-100" onClick={() => setConfirming(false)}>취소</button>
              <button type="button" className="rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-700" onClick={install}>확장 프로그램 추가</button>
            </div>
          </div>
        )}
        {devtools && (
          <section aria-label="개발자 도구" className="flex h-[46%] min-h-[150px] shrink-0 flex-col border-t-2 border-slate-300 bg-white">
            <div className="flex shrink-0 items-center border-b bg-slate-50 text-[11px]">
              {["요소", "콘솔", "소스"].map(t => <span key={t} className="px-3 py-1.5 text-slate-400">{t}</span>)}
              <span className="border-b-2 border-blue-600 px-3 py-1.5 font-semibold text-blue-700">네트워크</span>
              <button type="button" aria-label="개발자 도구 닫기" className="ml-auto px-2" onClick={() => setDevtools(false)}><X size={13} /></button>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b px-2 py-1.5 text-[11px]">
              <CircleDot size={13} className="text-red-600" aria-label="기록 중" />
              <button type="button" aria-label="네트워크 로그 지우기" title="지우기" className="rounded p-1 hover:bg-slate-100" onClick={() => setRequests([])}><Ban size={13} /></button>
              {(["전체", "Fetch/XHR", "문서"] as Filter[]).map(f => <button key={f} type="button" aria-pressed={filter === f} className={chip(filter === f)} onClick={() => setFilter(f)}>{f}</button>)}
              <button type="button" disabled={!requests.length} className="ml-auto flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 hover:bg-blue-50 disabled:opacity-40" onClick={exportHar}>
                <Download size={13} />HAR 내보내기 (정리됨)…
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-auto">
              {!requests.length ? (
                <p className="p-4 leading-relaxed text-slate-500">
                  네트워크 활동을 기록하는 중입니다. {source ? "개발자 도구를 연 뒤에 오간 요청만 기록되므로, 새로 고침(F5)을 눌러 페이지를 다시 불러오세요." : "먼저 새 탭의 바로가기에서 사이트를 여세요."}
                </p>
              ) : (
                <table className="w-full border-collapse text-[11px]">
                  <thead><tr className="bg-slate-50 text-left">{["이름", "상태", "유형", "크기", "시간"].map(h => <th key={h} className="border-b px-2 py-1 font-normal text-slate-500">{h}</th>)}</tr></thead>
                  <tbody>{shown.map(r => (
                    <tr key={r.url} className={r.body && r.kind !== "문서" ? "bg-amber-50" : ""}>
                      <td className="border-b px-2 py-1 font-mono">{r.name}</td><td className="border-b px-2 py-1">200</td><td className="border-b px-2 py-1">{r.kind}</td>
                      <td className="border-b px-2 py-1">{r.size.toLocaleString("ko-KR")} B</td><td className="border-b px-2 py-1">{r.time} ms</td>
                    </tr>
                  ))}</tbody>
                </table>
              )}
            </div>
            {source && requests.length > 0 && <p className="shrink-0 border-t bg-amber-50 px-3 py-1.5 leading-relaxed text-amber-900">{source.note}</p>}
          </section>
        )}
      </div>
    </WindowFrame>
  );
};

export default ChromeWindow;
