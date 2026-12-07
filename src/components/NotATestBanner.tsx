const NotATestBanner = ({ className = "" }: { className?: string }) => (
  <div role="note" className={`w-full rounded-xl border-2 border-red-600 bg-red-50 px-4 py-3 text-center text-red-700 shadow-sm break-keep ${className}`}>
    <p className="text-xl font-extrabold sm:text-2xl">이 사이트는 시험이 아닙니다</p>
    <p className="mt-1 text-sm font-semibold sm:text-base">점수를 매기거나 결과를 어디에 보내지 않습니다. 틀려도 괜찮으니 편하게 연습하세요.</p>
  </div>
);

export default NotATestBanner;
