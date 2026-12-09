import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";

interface CurrentQuestCardProps {
  instruction: string;
  hint?: string;
  steps?: string[];
  alreadyCompleted?: boolean;
  modeBadge?: { label: string; hint?: string };
  stages?: { labels: string[]; current: number; done: number };
}

const CurrentQuestCard = ({ instruction, hint, steps, alreadyCompleted, modeBadge, stages }: CurrentQuestCardProps) => {
  const [expanded, setExpanded] = useState(false);
  useEffect(() => { setExpanded(!!steps?.length); }, [instruction, steps]);
  const isLong = instruction.length > 60;
  return (
    <section
      data-expanded={expanded} className="current-quest-card shrink-0 border-b border-border bg-card px-3 sm:px-4 py-2 sm:py-2.5 flex items-start gap-3 z-20"
      aria-label="지금 할 일"
    >
      <div className="shrink-0 mt-0.5 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-secondary/25 text-secondary-foreground text-fluid-2xs font-display">
        <Sparkles className="w-3 h-3" /> 지금 할 일
      </div>

      <div className="flex-1 min-w-0">
        {modeBadge && (
          <div className="mb-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-fluid-2xs font-display">
            {modeBadge.label}
          </div>
        )}
        {stages && (
          <ol aria-label="이 과제의 단계" className="mb-1 flex flex-wrap gap-1">
            {stages.labels.map((label, i) => {
              const state = i < stages.done ? "done" : i === stages.current ? "now" : "todo";
              return (
                <li key={label} aria-current={state === "now" ? "step" : undefined} className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-fluid-2xs ${state === "done" ? "border-emerald-300 bg-emerald-50 text-emerald-800" : state === "now" ? "border-amber-400 bg-amber-50 font-semibold text-amber-900" : "border-slate-200 text-slate-500"}`}>
                  {state === "done" ? "✓" : `${i + 1}.`} {label}
                </li>
              );
            })}
          </ol>
        )}
        <p
          className={`font-display text-fluid-sm sm:text-fluid-base text-foreground ${
            expanded || !isLong ? "" : "line-clamp-2"
          }`}
        >
          {instruction}
        </p>
        {alreadyCompleted && (
          <div className="inline-flex items-center gap-1 mt-1 text-fluid-2xs text-accent">
            <CheckCircle2 className="w-3 h-3" /> 완료한 실습입니다. 다시 연습해도 점수는 그대로입니다.
          </div>
        )}
        {modeBadge?.hint && (
          <div className="text-fluid-2xs text-muted-foreground mt-0.5">{modeBadge.hint}</div>
        )}
        {expanded && !!steps?.length && (
          <ol aria-label="자세한 순서" className="mt-1.5 list-decimal pl-5 space-y-0.5 text-fluid-xs text-foreground/90 max-h-[26vh] overflow-y-auto">
            {steps.map(step => <li key={step}>{step}</li>)}
          </ol>
        )}
        {expanded && hint && (
          <div className="mt-1 inline-flex items-start gap-1 text-fluid-2xs text-muted-foreground">
            <RotateCcw className="w-3 h-3 mt-0.5" /> <span>{hint}</span>
          </div>
        )}
      </div>

      {(isLong || hint || !!steps?.length) && (
        <button
          onClick={() => setExpanded(v => !v)}
          aria-label={expanded ? "실습 설명 접기" : "실습 설명 펼치기"}
          className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-md hover:bg-muted transition"
        >
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      )}
    </section>
  );
};

export default CurrentQuestCard;