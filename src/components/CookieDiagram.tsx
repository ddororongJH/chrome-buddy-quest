const STEPS = [
  { icon: "🌐", title: "1. 사이트에 처음 들어감", body: "사이트가 내 브라우저에 작은 메모(쿠키)를 맡깁니다. 예: \"이 사람은 로그인했음\", \"장바구니에 2개\"." },
  { icon: "🍪", title: "2. 브라우저가 메모를 보관", body: "메모는 내 컴퓨터의 브라우저 안에 사이트별로 저장됩니다. 다른 사이트는 이 메모를 볼 수 없습니다." },
  { icon: "🔁", title: "3. 다음에 다시 들어감", body: "브라우저가 메모를 사이트에 보여 줍니다. 그래서 로그인이 유지되고 설정이 기억됩니다." },
];

const CookieDiagram = ({ compact = false }: { compact?: boolean }) => (
  <figure className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-slate-800" aria-label="쿠키 개념도">
    <figcaption className="mb-2 text-sm font-bold text-amber-900">쿠키란? 사이트가 내 브라우저에 맡겨 두는 작은 메모</figcaption>
    <ol className={compact ? "grid gap-2" : "grid gap-2 sm:grid-cols-3"}>
      {STEPS.map((s, i) => (
        <li key={s.title} className="relative rounded-lg border border-amber-200 bg-white p-2.5">
          <p className="text-sm font-semibold"><span aria-hidden="true" className="mr-1 text-lg">{s.icon}</span>{s.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">{s.body}</p>
          {!compact && i < STEPS.length - 1 && <span aria-hidden="true" className="absolute -right-2.5 top-1/2 hidden -translate-y-1/2 text-amber-500 sm:block">▶</span>}
        </li>
      ))}
    </ol>
    <div className="mt-2 grid gap-2 sm:grid-cols-2">
      <p className="rounded-lg bg-white p-2.5 text-xs leading-relaxed"><strong className="text-red-700">쿠키를 지우면</strong> 사이트마다 로그아웃되고, 저장된 설정과 장바구니가 사라집니다. 다시 로그인하면 됩니다.</p>
      <p className="rounded-lg bg-white p-2.5 text-xs leading-relaxed"><strong className="text-blue-700">언제 지우나요?</strong> 여럿이 쓰는 컴퓨터를 다 썼을 때, 사이트가 이상하게 동작해 담당자가 지워 보라고 할 때 지웁니다.</p>
    </div>
  </figure>
);

export default CookieDiagram;
