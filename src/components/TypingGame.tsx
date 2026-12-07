import { useEffect, useMemo, useRef, useState } from "react";
import NotATestBanner from "./NotATestBanner";
import { ArrowLeft, ArrowRight, RotateCcw, Trophy } from "lucide-react";
import { gradeTyping, loadTypingBest, saveTypingBest, TYPING_ROUNDS, type TypingBest, type TypingResult } from "@/features/typing/typing";

const pickSentences = () => TYPING_ROUNDS.map(pool => pool[Math.floor(Math.random() * pool.length)]);
const pct = (n: number) => `${Math.round(n * 100)}%`;

const TypingGame = ({ onBack }: { onBack: () => void }) => {
  const [sentences, setSentences] = useState(pickSentences);
  const [round, setRound] = useState(0);
  const [typed, setTyped] = useState("");
  const [results, setResults] = useState<TypingResult[]>([]);
  const [last, setLast] = useState<TypingResult | null>(null);
  const [best, setBest] = useState<TypingBest | null>(loadTypingBest);
  const [newBest, setNewBest] = useState(false);
  const startedAt = useRef<number | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const target = sentences[round];
  const finished = results.length === sentences.length;
  const summary = useMemo(() => {
    if (results.length === 0) return { total: 0, speed: 0, accuracy: 0 };
    return {
      total: results.reduce((s, r) => s + r.score, 0),
      speed: Math.round(results.reduce((s, r) => s + r.speed, 0) / results.length),
      accuracy: results.reduce((s, r) => s + r.accuracy, 0) / results.length,
    };
  }, [results]);

  useEffect(() => { if (last) nextRef.current?.focus(); else inputRef.current?.focus(); }, [last, round, finished]);

  const submit = () => {
    if (last || !typed.trim() || startedAt.current === null) return;
    const result = gradeTyping(target, typed, Date.now() - startedAt.current);
    const all = [...results, result];
    setLast(result);
    setResults(all);
    if (all.length === sentences.length) {
      const total = all.reduce((s, r) => s + r.score, 0);
      if (!best || total > best.total) {
        const record = {
          total,
          speed: Math.round(all.reduce((s, r) => s + r.speed, 0) / all.length),
          accuracy: all.reduce((s, r) => s + r.accuracy, 0) / all.length,
        };
        saveTypingBest(record);
        setBest(record);
        setNewBest(true);
      }
    }
  };

  const next = () => {
    setLast(null);
    setTyped("");
    startedAt.current = null;
    if (!finished) setRound(r => r + 1);
  };

  const restart = () => {
    setSentences(pickSentences());
    setRound(0);
    setTyped("");
    setResults([]);
    setLast(null);
    setNewBest(false);
    startedAt.current = null;
  };

  const typedChars = [...typed];
  const showSummary = finished && !last;

  return (
    <main className="min-h-[100dvh] bg-slate-100 p-4 sm:p-6 text-slate-900">
      <NotATestBanner className="mx-auto mb-3 max-w-2xl" />
      <div className="mx-auto w-full max-w-3xl">
        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={onBack} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-sm text-slate-700 hover:bg-slate-200">
            <ArrowLeft className="h-4 w-4" /> 처음 화면으로
          </button>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-sm text-amber-900">
            <Trophy className="h-4 w-4" aria-hidden="true" /> 최고 기록 {best ? `${best.total}점` : "없음"}
          </span>
        </div>

        <header className="mt-2">
          <h1 className="text-2xl font-semibold">한글 타자 연습</h1>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            보이는 문장을 그대로 치고 Enter 를 누릅니다. 문장은 여섯 번에 걸쳐 조금씩 길어집니다.
            점수는 빠르기(1분에 누른 글쇠 수)에 정확도를 곱한 값입니다. 틀린 글자가 있으면 점수가 깎이니 빠르기보다 정확하게 치는 것이 먼저입니다.
          </p>
        </header>

        {showSummary ? (
          <section className="mt-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm" aria-labelledby="typing-summary">
            <h2 id="typing-summary" className="text-lg font-semibold">여섯 문장을 모두 쳤습니다</h2>
            {newBest && <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">최고 기록을 새로 세웠습니다.</p>}
            <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-slate-50 p-3"><dt className="text-xs text-slate-600">총점</dt><dd className="text-2xl font-semibold">{summary.total}</dd></div>
              <div className="rounded-lg bg-slate-50 p-3"><dt className="text-xs text-slate-600">평균 빠르기</dt><dd className="text-2xl font-semibold">{summary.speed}<span className="text-sm font-normal"> 타</span></dd></div>
              <div className="rounded-lg bg-slate-50 p-3"><dt className="text-xs text-slate-600">평균 정확도</dt><dd className="text-2xl font-semibold">{pct(summary.accuracy)}</dd></div>
            </dl>
            <table className="mt-4 w-full text-sm">
              <thead><tr className="border-b text-left text-slate-600"><th className="py-1.5 font-medium">문장</th><th className="font-medium">글자 수</th><th className="font-medium">빠르기</th><th className="font-medium">정확도</th><th className="font-medium">점수</th></tr></thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i} className="border-b last:border-0"><td className="py-1.5">{i + 1}번째</td><td>{[...sentences[i]].length}</td><td>{r.speed} 타</td><td>{pct(r.accuracy)}</td><td>{r.score}</td></tr>
                ))}
              </tbody>
            </table>
            {best && <p className="mt-3 text-sm text-slate-600">이 컴퓨터의 최고 기록: {best.total}점 (평균 {best.speed} 타, 정확도 {pct(best.accuracy)})</p>}
            <button type="button" onClick={restart} className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0067c0] px-4 text-white hover:bg-[#005aa8]">
              <RotateCcw className="h-4 w-4" /> 다시 도전하기
            </button>
          </section>
        ) : (
          <section className="mt-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm" aria-label="타자 연습">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>{round + 1} / {sentences.length} 번째 문장 · {[...target].length}글자</span>
              <span>지금까지 {summary.total}점</span>
            </div>
            <p className="mt-3 rounded-lg bg-slate-50 p-4 text-xl leading-loose tracking-wide" aria-label={`칠 문장: ${target}`}>
              {[...target].map((ch, i) => {
                const composing = !last && i === typedChars.length - 1;
                const state = i >= typedChars.length || composing ? "" : typedChars[i] === ch ? "text-emerald-700" : "rounded bg-rose-100 text-rose-700";
                return <span key={i} aria-hidden="true" className={state}>{ch}</span>;
              })}
            </p>
            <textarea
              ref={inputRef}
              value={typed}
              readOnly={!!last}
              rows={3}
              aria-label="여기에 문장을 치세요"
              placeholder="여기에 그대로 치고 Enter 를 누르세요"
              autoComplete="off" autoCorrect="off" spellCheck={false}
              onPaste={e => e.preventDefault()}
              onDrop={e => e.preventDefault()}
              onChange={e => {
                const value = e.target.value.replace(/\n/g, "");
                if (value && startedAt.current === null) startedAt.current = Date.now();
                setTyped(value);
              }}
              onKeyDown={e => {
                if (e.key !== "Enter") return;
                e.preventDefault();
                if (!e.nativeEvent.isComposing) submit();
              }}
              className="mt-3 w-full resize-none rounded-lg border border-slate-300 p-3 text-xl leading-relaxed outline-none focus:border-[#0067c0] focus:ring-2 focus:ring-blue-100"
            />
            {last ? (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3" role="status">
                <p className="text-[15px]">
                  빠르기 <strong>{last.speed} 타</strong> · 정확도 <strong>{pct(last.accuracy)}</strong> · 이번 점수 <strong>{last.score}점</strong>
                  {last.accuracy < 1 && <span className="block text-sm text-slate-600">붉게 표시된 글자가 다르게 쳐진 곳입니다.</span>}
                </p>
                <button ref={nextRef} type="button" onClick={next} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0067c0] px-4 text-white hover:bg-[#005aa8]">
                  {finished ? "결과 보기" : "다음 문장"} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-600">시간은 첫 글자를 칠 때부터 잽니다. 한글이 쳐지지 않으면 키보드의 한/영 키를 누르세요.</p>
            )}
          </section>
        )}
      </div>
    </main>
  );
};

export default TypingGame;
