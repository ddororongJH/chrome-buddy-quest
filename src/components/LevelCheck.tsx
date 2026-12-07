import { useState } from "react";
import NotATestBanner from "./NotATestBanner";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { QUEST_LEVELS } from "@/types/quest";
import {
  LEVEL_ANSWERS, LEVEL_CHECK_QUESTIONS, levelStatuses, recommendLevel,
  type LevelAnswer, type LevelStatus,
} from "@/features/learning/levelCheck";

interface LevelCheckProps {
  onStart: (level: number) => void;
  onBack: () => void;
}

const STATUS_LABEL: Record<LevelStatus, string> = { ok: "익숙함", review: "다시 보기", new: "처음" };
const STATUS_CLASS: Record<LevelStatus, string> = {
  ok: "bg-emerald-50 text-emerald-800 border-emerald-200",
  review: "bg-amber-50 text-amber-900 border-amber-200",
  new: "bg-slate-100 text-slate-700 border-slate-200",
};

const LevelCheck = ({ onStart, onBack }: LevelCheckProps) => {
  const [answers, setAnswers] = useState<Record<string, LevelAnswer>>({});
  const [showResult, setShowResult] = useState(false);
  const answered = LEVEL_CHECK_QUESTIONS.filter(q => answers[q.id]).length;
  const total = LEVEL_CHECK_QUESTIONS.length;
  const done = answered === total;

  if (showResult) {
    const recommended = recommendLevel(answers);
    const statuses = levelStatuses(answers);
    const rec = QUEST_LEVELS.find(l => l.level === recommended);
    return (
      <main className="min-h-[100dvh] bg-slate-100 p-4 sm:p-6 text-slate-900">
      <NotATestBanner className="mx-auto mb-3 max-w-2xl" />
        <div className="mx-auto w-full max-w-2xl">
          <button type="button" onClick={() => setShowResult(false)} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-sm text-slate-700 hover:bg-slate-200">
            <ArrowLeft className="h-4 w-4" /> 답 고치기
          </button>
          <section className="mt-2 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm" aria-labelledby="level-result-title">
            <p className="text-sm text-slate-600">확인 결과</p>
            <h1 id="level-result-title" className="mt-1 text-2xl font-semibold">{rec?.label} 부터 시작하시면 좋겠습니다</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              앞 단계는 건너뛰지만 잠기지 않습니다. 목록에서 언제든 골라 연습할 수 있고, 추천 단계 뒤쪽을 마치면 건너뛴 실습이 이어서 나옵니다.
            </p>
            <button type="button" onClick={() => onStart(recommended)} className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0067c0] px-4 text-white hover:bg-[#005aa8]">
              {rec?.label} 부터 시작하기 <ArrowRight className="h-4 w-4" />
            </button>

            <h2 className="mt-6 text-sm font-semibold text-slate-700">단계별로 보기 (다른 단계를 눌러 시작할 수도 있습니다)</h2>
            <ul className="mt-2 grid gap-2">
              {QUEST_LEVELS.map(l => {
                const status = statuses.find(s => s.level === l.level)?.status ?? "review";
                return (
                  <li key={l.level}>
                    <button type="button" onClick={() => onStart(l.level)} aria-label={`${l.label} 부터 시작하기 (${STATUS_LABEL[status]})`}
                      className={`flex w-full items-center gap-3 rounded-lg border bg-white p-3 text-left hover:border-[#0067c0] ${l.level === recommended ? "border-[#0067c0] ring-1 ring-[#0067c0]" : "border-slate-200"}`}>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{l.label}{l.level === recommended && <span className="ml-2 text-xs text-[#0067c0]">추천</span>}</span>
                        <span className="block text-sm text-slate-600">{l.summary}</span>
                      </span>
                      <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${STATUS_CLASS[status]}`}>{STATUS_LABEL[status]}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[100dvh] bg-slate-100 p-4 sm:p-6 text-slate-900">
      <NotATestBanner className="mx-auto mb-3 max-w-2xl" />
      <div className="mx-auto w-full max-w-2xl">
        <button type="button" onClick={onBack} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-sm text-slate-700 hover:bg-slate-200">
          <ArrowLeft className="h-4 w-4" /> 처음 화면으로
        </button>
        <header className="mt-2">
          <h1 className="text-2xl font-semibold">어디서부터 시작할지 확인하기</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            시험이 아닙니다. 점수를 매기지 않고, 답은 이 컴퓨터 밖으로 나가지 않습니다.
            평소 모습대로 고르시면 알맞은 단계를 알려 드립니다. 2~3분이면 됩니다.
          </p>
        </header>

        <ol className="mt-4 grid gap-3">
          {LEVEL_CHECK_QUESTIONS.map((q, i) => (
            <li key={q.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <fieldset>
                <legend className="text-[15px] leading-relaxed"><span className="mr-1.5 font-semibold text-slate-500">{i + 1}.</span>{q.text}</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {LEVEL_ANSWERS.map(a => {
                    const picked = answers[q.id] === a.id;
                    return (
                      <label key={a.id} className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${picked ? "border-[#0067c0] bg-blue-50 text-[#004e91]" : "border-slate-300 hover:bg-slate-50"}`}>
                        <input type="radio" name={q.id} className="sr-only" checked={picked} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: a.id }))} />
                        <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border ${picked ? "border-[#0067c0] bg-[#0067c0] text-white" : "border-slate-400"}`} aria-hidden="true">{picked && <Check className="h-3 w-3" />}</span>
                        {q.answers?.[a.id] ?? a.label}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </li>
          ))}
        </ol>

        <div className="sticky bottom-0 mt-4 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-md">
          <span className="text-sm text-slate-600" aria-live="polite">{answered} / {total} 문항에 답했습니다</span>
          <button type="button" disabled={!done} onClick={() => setShowResult(true)} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0067c0] px-4 text-white disabled:cursor-not-allowed disabled:bg-slate-300">
            결과 보기 <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </main>
  );
};

export default LevelCheck;
