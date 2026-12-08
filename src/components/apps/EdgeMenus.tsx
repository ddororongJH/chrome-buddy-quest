import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export type MenuEntry =
  | { sep: true }
  | { label: string; icon?: ReactNode; shortcut?: string; submenu?: boolean; disabled?: boolean; highlight?: boolean; onSelect: () => void }
  | { custom: ReactNode; key: string };

export type PopPosition = { top: number; left?: number; right?: number };

// 실제 Edge 메뉴처럼 창 밖으로 펼쳐지고, 화면 아래를 넘으면 위로 올린다.
export function EdgePopup({ position, onClose, children, width, role, ariaLabel, className = '' }: { position: PopPosition; onClose: () => void; children: ReactNode; width: string; role: 'menu' | 'dialog'; ariaLabel: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(position.top);
  useLayoutEffect(() => {
    const height = box.current?.offsetHeight || 0;
    setTop(Math.max(8, Math.min(position.top, window.innerHeight - 8 - height)));
  }, [position.top, children]);
  useEffect(() => {
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') { event.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', key, true);
    return () => window.removeEventListener('keydown', key, true);
  }, [onClose]);
  const style: CSSProperties = { top, width, maxHeight: 'calc(100vh - 16px)', ...(position.left !== undefined ? { left: Math.max(8, Math.min(position.left, window.innerWidth - 8 - (box.current?.offsetWidth || 300))) } : { right: Math.max(8, position.right ?? 8) }) };
  return createPortal(<>
    <div className="fixed inset-0 z-[70]" onMouseDown={onClose} onContextMenu={event => { event.preventDefault(); onClose(); }} />
    <div ref={box} role={role} aria-label={ariaLabel} className={'fixed z-[71] overflow-y-auto rounded-lg border border-slate-200 bg-white text-[13px] text-slate-800 shadow-[0_8px_24px_rgba(0,0,0,0.18)] ' + className} style={style} onContextMenu={event => event.preventDefault()}>
      {children}
    </div>
  </>, document.body);
}

export function EdgePopMenu({ entries, ariaLabel, position, onClose, width = 'min(19rem, calc(100vw - 16px))' }: { entries: MenuEntry[]; ariaLabel: string; position: PopPosition; onClose: () => void; width?: string }) {
  return <EdgePopup role="menu" ariaLabel={ariaLabel} position={position} onClose={onClose} width={width} className="py-1">
    {entries.map((entry, index) => {
      if ('sep' in entry) return <div key={'sep' + index} role="separator" className="my-1 border-t border-slate-200" />;
      if ('custom' in entry) return <div key={entry.key}>{entry.custom}</div>;
      return <button key={entry.label} type="button" role="menuitem" disabled={entry.disabled} onClick={() => entry.onSelect()} className={'flex min-h-[32px] w-full items-center gap-3 px-3 text-left hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent ' + (entry.highlight ? 'bg-yellow-100 ring-2 ring-inset ring-yellow-400' : '')}>
        <span className="flex w-4 shrink-0 justify-center text-slate-600" aria-hidden="true">{entry.icon}</span>
        <span className="min-w-0 flex-1 truncate">{entry.label}</span>
        {entry.shortcut && <span className="shrink-0 pl-3 text-[12px] text-slate-500">{entry.shortcut}</span>}
        {entry.submenu && <span className="shrink-0 text-[10px] text-slate-600" aria-hidden="true">▶</span>}
      </button>;
    })}
  </EdgePopup>;
}

export function FavoritesHubIcon({ size = 18 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 3.5l1.9 3.9 4.3.6-3.1 3 .7 4.3L9 13.3l-3.8 2 .7-4.3-3.1-3 4.3-.6z" />
    <path d="M15 14h6M15 17.5h6M12 21h9" />
  </svg>;
}
