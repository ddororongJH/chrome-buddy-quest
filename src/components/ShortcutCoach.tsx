import { useCallback, useEffect, useRef, useState } from "react";
import type { ShortcutQuestDef, ShortcutQuestType } from "@/types/shortcutQuests";
import type { LearningEvent } from "@/features/quests/questEvents";

interface ShortcutCoachProps {
  def: ShortcutQuestDef;
  emit: (event: LearningEvent) => unknown;
}

const OS_WINDOW_MS = 2500;

const matches = (def: ShortcutQuestDef, e: KeyboardEvent) =>
  e.code === def.code && e.ctrlKey === !!def.ctrl && e.altKey === !!def.alt &&
  e.shiftKey === !!def.shift && e.metaKey === !!def.win;

const ShortcutCoach = ({ def, emit }: ShortcutCoachProps) => {
  const [done, setDone] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const armed = useRef({ at: 0, shift: false });
  const doneRef = useRef(false);

  useEffect(() => { doneRef.current = false; setDone(false); setCapturing(false); setBox(null); }, [def.id]);

  const pass = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setDone(true);
    emit({ type: "SHORTCUT_PRESSED", shortcut: def.id as ShortcutQuestType });
  }, [def.id, emit]);

  const pressed = useCallback(() => {
    if (doneRef.current) return;
    if (def.drag) setCapturing(true); else pass();
  }, [def.drag, pass]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (matches(def, e)) {
        if (!def.native) e.preventDefault();
        pressed();
        return;
      }
      if (!def.os) return;
      const lead = def.win ? e.key === "Meta" || e.key === "OS" : e.key === "Alt";
      if (lead) armed.current = { at: Date.now(), shift: e.shiftKey };
      else if (e.key === "Shift" && Date.now() - armed.current.at < OS_WINDOW_MS) armed.current.shift = true;
    };
    const blur = () => {
      if (!def.os || Date.now() - armed.current.at > OS_WINDOW_MS) return;
      if (def.shift && !armed.current.shift) return;
      armed.current.at = 0;
      pressed();
    };
    window.addEventListener("keydown", down, true);
    window.addEventListener("blur", blur);
    return () => { window.removeEventListener("keydown", down, true); window.removeEventListener("blur", blur); };
  }, [def, pressed]);

  const point = (e: React.PointerEvent) => ({ x: e.clientX, y: e.clientY });

  return (
    <>
      {capturing && !done && (
        <div
          role="application"
          aria-label="캡처할 부분 끌어서 정하기"
          className="fixed inset-0 z-[200] bg-black/45 cursor-crosshair touch-none"
          onPointerDown={e => { start.current = point(e); setBox({ ...point(e), w: 0, h: 0 }); }}
          onPointerMove={e => {
            if (!start.current) return;
            const p = point(e);
            setBox({ x: Math.min(p.x, start.current.x), y: Math.min(p.y, start.current.y), w: Math.abs(p.x - start.current.x), h: Math.abs(p.y - start.current.y) });
          }}
          onPointerUp={() => {
            const ok = !!box && box.w > 30 && box.h > 30;
            start.current = null;
            if (ok) { setCapturing(false); pass(); } else setBox(null);
          }}
        >
          <p className="absolute top-6 left-1/2 -translate-x-1/2 bg-white text-slate-900 rounded-lg px-4 py-2 text-sm shadow-lg">
            마우스 왼쪽 버튼을 누른 채 끌어서 캡처할 부분을 네모로 정하세요.
          </p>
          {box && <div className="absolute border-2 border-white bg-white/20" style={{ left: box.x, top: box.y, width: box.w, height: box.h }} />}
        </div>
      )}
      <div
        data-testid="shortcut-coach"
        className="absolute left-1/2 -translate-x-1/2 top-3 z-[90] w-[min(92%,460px)] rounded-xl border border-slate-200 bg-white/95 shadow-xl p-3 text-slate-800"
      >
        <div className="flex flex-wrap items-center justify-center gap-1.5" aria-label={`누를 키: ${def.keys.join(" 더하기 ")}`}>
          {def.keys.map((k, i) => (
            <span key={k} className="flex items-center gap-1.5">
              {i > 0 && <span className="text-slate-400 text-sm">+</span>}
              <kbd className="min-w-[44px] text-center rounded-md border border-slate-300 border-b-4 bg-slate-50 px-2.5 py-1.5 text-base font-semibold">{k}</kbd>
            </span>
          ))}
        </div>
        {done ? (
          <p role="status" className="mt-2 text-sm text-green-800 bg-green-50 border border-green-200 rounded-lg px-3 py-2 leading-relaxed">{def.result}</p>
        ) : (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-slate-600 leading-relaxed flex-1 min-w-[180px]">
              {def.os
                ? "실제 키보드로 누르면 내 컴퓨터에서도 그대로 작동합니다. 확인한 뒤 이 화면으로 돌아오세요."
                : "앞의 키를 누른 채로 마지막 키를 누르세요."}
            </p>
            <button type="button" onClick={pressed} className="rounded-lg border border-blue-300 bg-blue-50 text-blue-800 text-xs px-3 py-2 hover:bg-blue-100">
              화면에서 누르기
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default ShortcutCoach;
