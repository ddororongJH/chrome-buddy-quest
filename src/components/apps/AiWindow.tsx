import { useEffect, useRef, useState } from "react";
import { Bot, ExternalLink, Paperclip, Send, X } from "lucide-react";
import WindowFrame from "./WindowFrame";
import { useQuestEmit } from "@/features/quests/useQuestEngine";
import { downloadPracticeFile, loadPracticeFiles, type PracticeFile } from "@/lib/browserPractice";
import { HAR_SOURCES, buildHar, harSourceForHost, requestsFor, type HarSource } from "@/lib/harSources";

interface AiWindowProps { onClose: () => void; onMinimize?: () => void; initialTab?: Tab }

type Tab = "chat" | "data" | "ready" | "github";
type GithubState = "joined" | "already" | "later";
interface Message { id: number; from: "me" | "ai"; text: string; file?: string; table?: HarSource; soonest?: string }

export const AiIcon = ({ size = 16 }: { size?: number }) => (
  <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#c96442] text-white" style={{ width: size, height: size }}>
    <Bot size={Math.round(size * 0.72)} />
  </span>
);

const DATA_ITEMS = [
  { id: "notice", text: "교육청 누리집에 누구나 볼 수 있게 올라온 채용 공고문", ok: true, why: "이미 공개된 자료입니다." },
  { id: "roster", text: "이름, 주민등록번호, 연락처가 적힌 명단", ok: false, why: "개인정보입니다. 지우거나 가린 뒤에도 다시 확인합니다." },
  { id: "har", text: "로그인한 업무 시스템 화면에서 내려받은 HAR 파일", ok: false, why: "로그인 정보와 업무 자료가 함께 들어 있을 수 있습니다." },
  { id: "internal", text: "비공개로 분류된 내부 결재 문서", ok: false, why: "공개 범위가 정해진 문서는 기관 밖 서비스에 올리지 않습니다." },
  { id: "schedule", text: "개인정보가 없는 회의 일정표", ok: true, why: "개인정보와 비공개 내용이 없으면 넣을 수 있습니다." },
] as const;

const READY_ITEMS = [
  "이 일의 결과물이 어떤 모양이어야 하는지 말로 설명할 수 있습니까?",
  "넣을 자료에 개인정보나 비공개 내용이 없습니까? (또는 지웠습니까?)",
  "AI 가 낸 결과가 맞는지 내가 원본과 대조해 확인할 수 있습니까?",
  "결과가 틀렸을 때 바로잡을 시간이 있습니까?",
  "이 일은 앞으로도 되풀이되는 일입니까?",
];

const plainReply = "질문을 받았습니다. (연습용으로 미리 준비한 답입니다.)\n\n실제 AI 에게는 세 가지를 함께 적으면 답이 좋아집니다.\n① 무엇을 해 달라는지: 요약, 표로 정리, 초안 작성 등\n② 어떤 자료로: 붙여 넣은 글, 첨부한 파일\n③ 어떤 모양으로: 표, 세 줄 요약, 공문 말투 등\n\n예) \"첨부한 공고 목록을 마감일이 빠른 순서로 표로 정리해 주세요.\"";

const AiWindow = ({ onClose, onMinimize, initialTab = "chat" }: AiWindowProps) => {
  const emit = useQuestEmit();
  const [tab, setTab] = useState<Tab>(initialTab);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [picker, setPicker] = useState(false);
  const [files, setFiles] = useState<PracticeFile[]>([]);
  const [attached, setAttached] = useState<PracticeFile | null>(null);
  const [notice, setNotice] = useState("");
  const [sorted, setSorted] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState(false);
  const [ready, setReady] = useState<Record<number, boolean>>({});
  const [github, setGithub] = useState<GithubState | null>(null);
  const seq = useRef(0);
  const readyRef = useRef<Record<number, boolean>>({});
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => { setTab(initialTab); }, [initialTab]);
  useEffect(() => { end.current?.scrollIntoView?.({ block: "end" }); }, [messages]);

  const refreshFiles = () => setFiles(loadPracticeFiles().filter(f => f.kind === "file" && !f.deleted && ["downloads", "documents"].includes(f.parent)));
  const openPicker = () => { refreshFiles(); setPicker(true); };
  const makeSampleHar = () => {
    const s = HAR_SOURCES[0];
    try { downloadPracticeFile(`${s.host}.har`, buildHar(s, requestsFor(s))); refreshFiles(); }
    catch (error) { setNotice(error instanceof Error ? error.message : "파일을 만들지 못했습니다."); }
  };

  const send = () => {
    const text = draft.trim();
    if (!text) { setNotice("보낼 내용을 먼저 입력하세요."); return; }
    setNotice("");
    const isHar = !!attached && attached.name.toLowerCase().endsWith(".har");
    const source = isHar ? harSourceForHost(attached!.name.slice(0, -4)) : undefined;
    const mine: Message = { id: ++seq.current, from: "me", text, file: attached?.name };
    let reply: Message;
    if (source) {
      const last = source.columns.length - 1;
      const first = [...source.rows].sort((a, b) => a[last].localeCompare(b[last]))[0];
      reply = { id: ++seq.current, from: "ai", table: source, soonest: `${first[0]} (${first[1]}, ${first[last]})`, text: `첨부한 ${attached!.name} 에서 '${source.title}' ${source.rows.length}건을 찾아 표로 정리했습니다.` };
    } else if (attached) {
      reply = { id: ++seq.current, from: "ai", text: `첨부한 ${attached.name} 을(를) 받았습니다. (연습용으로 미리 준비한 답입니다.)\n\n실제 AI 는 이 파일의 내용을 읽고 요약하거나 표로 정리해 줍니다. HAR 파일을 첨부하면 이 연습에서도 표로 정리한 답을 볼 수 있습니다.` };
    } else {
      reply = { id: ++seq.current, from: "ai", text: plainReply };
    }
    setMessages(list => [...list, mine, reply]);
    emit({ type: "AI_MESSAGE_SENT", length: text.length, attachment: !attached ? "none" : isHar ? "har" : "other" });
    setDraft(""); setAttached(null);
  };

  const checkData = () => {
    setChecked(true);
    const all = DATA_ITEMS.every(i => sorted[i.id] === i.ok);
    if (all) emit({ type: "AI_DATA_SORTED", correct: true });
  };
  const answerReady = (i: number, yes: boolean) => {
    const next = { ...readyRef.current, [i]: yes };
    readyRef.current = next;
    setReady(next);
    if (Object.keys(next).length === READY_ITEMS.length) emit({ type: "AI_READINESS_CHECKED", yes: Object.values(next).filter(Boolean).length, total: READY_ITEMS.length });
  };
  const answerGithub = (state: GithubState) => {
    setGithub(state);
    emit({ type: "AI_GITHUB_CHECKED", joined: state !== "later" });
  };
  const yesCount = Object.values(ready).filter(Boolean).length;
  const readyDone = Object.keys(ready).length === READY_ITEMS.length;
  const tabBtn = (id: Tab, label: string) => (
    <button key={id} type="button" role="tab" aria-selected={tab === id} className={`px-3 py-2 ${tab === id ? "border-b-2 border-[#c96442] font-semibold text-[#8a3f25]" : "text-slate-600 hover:bg-slate-100"}`} onClick={() => setTab(id)}>{label}</button>
  );
  const choice = (active: boolean) => `rounded border px-2.5 py-1.5 ${active ? "border-blue-500 bg-blue-100 text-blue-900" : "border-slate-300 bg-white hover:bg-slate-100"}`;

  return (
    <WindowFrame title="AI 도우미 (연습용)" icon={<AiIcon />} onClose={onClose} onMinimize={onMinimize}>
      <div className="relative flex h-full min-h-0 flex-col bg-[#faf9f5] text-xs text-slate-800">
        <div role="tablist" aria-label="AI 도우미 화면" className="flex shrink-0 border-b bg-white">
          {tabBtn("chat", "대화")}{tabBtn("data", "자료 넣기 전 확인")}{tabBtn("ready", "맡기기 전 점검")}{tabBtn("github", "GitHub 가입")}
        </div>
        {notice && <div role="status" className="flex shrink-0 justify-between gap-2 bg-blue-50 px-3 py-2 text-blue-900">{notice}<button type="button" aria-label="메시지 닫기" onClick={() => setNotice("")}><X size={14} /></button></div>}

        {tab === "chat" && (
          <>
            <div className="min-h-0 flex-1 overflow-auto p-3" aria-live="polite">
              {messages.length === 0 && (
                <div className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-3 leading-relaxed text-slate-600">
                  <p className="text-sm font-semibold text-slate-800">무엇을 도와드릴까요?</p>
                  <p className="mt-1">Claude, ChatGPT, Gemini 같은 AI 서비스는 모두 이런 모양입니다. 아래 칸에 글로 부탁하고, 종이 클립 단추로 파일을 첨부합니다.</p>
                  <p className="mt-1">이 창은 연습용이라 답이 미리 준비되어 있습니다. 실제 AI 는 답이 매번 조금씩 다르고 틀릴 수도 있습니다.</p>
                </div>
              )}
              {messages.map(m => (
                <div key={m.id} className={`mb-2 flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[88%] whitespace-pre-wrap rounded-xl px-3 py-2 leading-relaxed ${m.from === "me" ? "bg-[#ece7dc]" : "border border-slate-200 bg-white"}`}>
                    {m.file && <p className="mb-1 inline-flex items-center gap-1 rounded bg-white/70 px-2 py-0.5 font-mono text-[11px]"><Paperclip size={11} />{m.file}</p>}
                    <p>{m.text}</p>
                    {m.table && (
                      <>
                        <div className="mt-2 overflow-x-auto"><table className="w-full min-w-[380px] border-collapse">
                          <thead><tr>{m.table.columns.map(c => <th key={c} className="border border-slate-200 bg-slate-50 px-2 py-1 text-left">{c}</th>)}</tr></thead>
                          <tbody>{m.table.rows.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i} className="border border-slate-200 px-2 py-1">{c}</td>)}</tr>)}</tbody>
                        </table></div>
                        <p className="mt-2">마감이 가장 가까운 것: {m.soonest}</p>
                        <p className="mt-2 rounded bg-amber-50 p-2 text-amber-900">연습용으로 미리 준비한 답입니다. 실제 AI 가 만든 표는 건수와 날짜를 원본 화면과 꼭 대조하세요. 빠뜨리거나 잘못 옮기는 일이 있습니다.</p>
                      </>
                    )}
                  </div>
                </div>
              ))}
              <div ref={end} />
            </div>
            <form className="shrink-0 border-t bg-white p-2" onSubmit={e => { e.preventDefault(); send(); }}>
              {attached && <p className="mb-1 inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-1 font-mono text-[11px]"><Paperclip size={11} />{attached.name}<button type="button" aria-label="첨부 취소" onClick={() => setAttached(null)}><X size={12} /></button></p>}
              <div className="flex items-end gap-1.5">
                <button type="button" aria-label="파일 첨부" title="파일 첨부" className="rounded-lg border border-slate-300 p-2 hover:bg-slate-100" onClick={openPicker}><Paperclip size={15} /></button>
                <textarea aria-label="AI 에게 보낼 내용" rows={2} value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }} placeholder="부탁할 내용을 입력하세요. Enter 로 보내고, Shift+Enter 로 줄을 바꿉니다." className="min-h-[44px] flex-1 resize-none rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-[#c96442]" />
                <button type="submit" aria-label="보내기" className="rounded-lg bg-[#c96442] p-2 text-white hover:bg-[#b05535]"><Send size={15} /></button>
              </div>
            </form>
          </>
        )}

        {tab === "data" && (
          <div className="min-h-0 flex-1 overflow-auto p-3">
            <p className="mb-2 leading-relaxed text-slate-600">AI 서비스에 넣은 자료는 기관 밖의 서버로 나갑니다. 아래 자료를 넣어도 되는지 하나씩 고른 뒤 '확인' 을 누르세요.</p>
            <ul className="grid gap-2">{DATA_ITEMS.map(item => {
              const wrong = checked && sorted[item.id] !== item.ok;
              return (
                <li key={item.id} className={`rounded-lg border bg-white p-2.5 ${checked ? (wrong ? "border-red-300" : "border-green-300") : "border-slate-200"}`}>
                  <p className="leading-relaxed">{item.text}</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label={item.text}>
                    <button type="button" role="radio" aria-checked={sorted[item.id] === true} className={choice(sorted[item.id] === true)} onClick={() => { setSorted(v => ({ ...v, [item.id]: true })); setChecked(false); }}>넣어도 됨</button>
                    <button type="button" role="radio" aria-checked={sorted[item.id] === false} className={choice(sorted[item.id] === false)} onClick={() => { setSorted(v => ({ ...v, [item.id]: false })); setChecked(false); }}>넣으면 안 됨</button>
                  </div>
                  {checked && <p className={`mt-1.5 ${wrong ? "text-red-700" : "text-green-800"}`}>{wrong ? "다시 생각해 보세요. " : "맞습니다. "}{item.why}</p>}
                </li>
              );
            })}</ul>
            <button type="button" disabled={Object.keys(sorted).length < DATA_ITEMS.length} className="mt-3 rounded-lg bg-[#c96442] px-4 py-2 text-white disabled:opacity-40" onClick={checkData}>확인</button>
            <p className="mt-2 leading-relaxed text-slate-500">기관마다 기준이 다릅니다. 소속 기관의 보안 지침과 개인정보 처리 기준이 이 연습보다 먼저입니다.</p>
          </div>
        )}

        {tab === "ready" && (
          <div className="min-h-0 flex-1 overflow-auto p-3">
            <p className="mb-2 leading-relaxed text-slate-600">내 업무 가운데 AI 에게 맡겨 보고 싶은 일을 하나 떠올리고, 다섯 가지 물음에 답해 보세요. 정답은 없습니다.</p>
            <ol className="grid gap-2">{READY_ITEMS.map((q, i) => (
              <li key={q} className="rounded-lg border border-slate-200 bg-white p-2.5">
                <p className="leading-relaxed">{i + 1}. {q}</p>
                <div className="mt-1.5 flex gap-1.5" role="radiogroup" aria-label={q}>
                  <button type="button" role="radio" aria-checked={ready[i] === true} className={choice(ready[i] === true)} onClick={() => answerReady(i, true)}>예</button>
                  <button type="button" role="radio" aria-checked={ready[i] === false} className={choice(ready[i] === false)} onClick={() => answerReady(i, false)}>아니요</button>
                </div>
              </li>
            ))}</ol>
            {readyDone && <p role="status" className="mt-3 rounded-lg bg-amber-50 p-3 leading-relaxed text-amber-900">'예' 가 {yesCount}개입니다. {yesCount === READY_ITEMS.length ? "작게 시험해 보기 좋은 일입니다. 한 건만 맡겨 보고 결과를 원본과 대조하세요." : "'아니요' 인 항목부터 먼저 정리한 뒤에 맡기는 편이 안전합니다. 특히 2번과 3번이 '아니요' 이면 맡기지 않습니다."}</p>}
          </div>
        )}

        {tab === "github" && (
          <div className="min-h-0 flex-1 overflow-auto p-3 leading-relaxed">
            <p className="text-slate-600">Claude Code 로 작업한 내용을 보관하고 이어서 쓰려면 GitHub 계정이 필요합니다. 가입은 무료이고, 한 번만 하면 됩니다.</p>
            <div className="mt-2 rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-sm font-semibold">1. 실제 GitHub 사이트에서 가입합니다</p>
              <p className="mt-1 text-slate-600">아래 단추를 누르면 실제 브라우저의 새 탭에 github.com 이 열립니다. 이 연습 화면은 그대로 남아 있습니다.</p>
              <a href="https://github.com/signup" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#1f2328] px-4 py-2 text-sm text-white hover:bg-black"><ExternalLink size={14} aria-hidden="true" />GitHub 가입 화면 열기<span className="sr-only"> (새 탭)</span></a>
              <div className="mt-2 rounded bg-blue-50 p-2 text-blue-900">
                <p className="font-semibold">Google 계정으로 가입하기를 권합니다</p>
                <p>가입 화면에서 'Continue with Google' 을 누르고 평소 쓰는 Google 계정을 고르세요. 비밀번호를 새로 만들지 않아도 되고, 이메일 확인도 간단합니다.</p>
              </div>
              <ul className="mt-2 list-disc pl-4 text-slate-600">
                <li>사용자 이름(Username)은 영문과 숫자로 정합니다. 나중에 바꿀 수 있습니다.</li>
                <li>화면이 영어로 나옵니다. 크롬에서 마우스 오른쪽 단추 → '한국어로 번역' 을 쓰면 편합니다.</li>
                <li>요금제를 묻는 화면이 나오면 무료(Free)를 고릅니다.</li>
                <li>이 연습 화면에는 실제 비밀번호를 적지 않습니다.</li>
              </ul>
            </div>
            <div className="mt-2 rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-sm font-semibold">2. 가입을 마쳤으면 알려 주세요</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label="GitHub 가입 상태">
                <button type="button" role="radio" aria-checked={github === "joined"} className={choice(github === "joined")} onClick={() => answerGithub("joined")}>가입을 마쳤습니다</button>
                <button type="button" role="radio" aria-checked={github === "already"} className={choice(github === "already")} onClick={() => answerGithub("already")}>이미 가입되어 있습니다</button>
                <button type="button" role="radio" aria-checked={github === "later"} className={choice(github === "later")} onClick={() => answerGithub("later")}>나중에 하겠습니다</button>
              </div>
              {github && <p role="status" className="mt-2 rounded bg-amber-50 p-2 text-amber-900">{github === "later" ? "괜찮습니다. Claude Code 를 쓰기 전까지만 가입해 두면 됩니다. 가입한 뒤 이 화면에서 다시 골라 주세요." : "준비가 끝났습니다. 가입할 때 쓴 Google 계정과 사용자 이름을 기억해 두세요. Claude Code 에서 GitHub 를 연결할 때 씁니다."}</p>}
            </div>
          </div>
        )}

        {picker && (
          <div role="dialog" aria-label="첨부할 파일 고르기" className="absolute inset-x-3 bottom-16 z-30 max-h-[70%] overflow-auto rounded-xl border border-slate-300 bg-white p-3 shadow-2xl">
            <div className="mb-2 flex items-center justify-between"><p className="text-sm font-semibold">첨부할 파일 고르기</p><button type="button" aria-label="닫기" onClick={() => setPicker(false)}><X size={15} /></button></div>
            <p className="mb-2 text-slate-500">다운로드 폴더와 문서 폴더의 파일입니다.</p>
            <ul className="grid gap-1">{files.map(f => (
              <li key={f.id}><button type="button" className="flex w-full items-center justify-between gap-2 rounded border border-slate-200 px-2.5 py-2 text-left hover:border-blue-400 hover:bg-blue-50" onClick={() => { setAttached(f); setPicker(false); }}>
                <span className="font-mono">{f.name}</span><span className="shrink-0 text-slate-500">{f.parent === "downloads" ? "다운로드" : "문서"}</span>
              </button></li>
            ))}</ul>
            {!files.some(f => f.name.toLowerCase().endsWith(".har")) && (
              <div className="mt-2 rounded bg-amber-50 p-2 leading-relaxed text-amber-900">
                다운로드 폴더에 HAR 파일이 없습니다. 3단계 'HAR 내려받기' 실습에서 받은 파일이 여기에 보입니다.
                <button type="button" className="mt-1.5 block rounded border border-amber-400 bg-white px-2.5 py-1.5" onClick={makeSampleHar}>연습용 HAR 파일 받아 두기</button>
              </div>
            )}
          </div>
        )}
      </div>
    </WindowFrame>
  );
};

export default AiWindow;
