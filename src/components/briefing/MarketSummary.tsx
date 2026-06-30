export default function MarketSummary() {
  return (
    <div className="glass-card rounded-xl p-lg relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-50"></div>
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center mb-md border-b border-white/5 pb-md">
        <h2 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-background flex items-center gap-sm">
          <span className="material-symbols-outlined text-primary">analytics</span> Market Synopsis
        </h2>
        <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant bg-surface-container-high px-sm py-unit rounded-full mt-sm md:mt-0">AI Generated</span>
      </div>
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-md mb-md">
        <div className="bg-surface-container/50 p-md rounded-lg border border-white/5">
          <div className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-unit">IHSG</div>
          <div className="font-data-mono text-[16px] leading-[24px] font-medium text-on-background">7,342.10</div>
          <div className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-primary mt-unit flex items-center">
            <span className="material-symbols-outlined text-[14px]">trending_up</span> +0.52%
          </div>
        </div>
        <div className="bg-surface-container/50 p-md rounded-lg border border-white/5">
          <div className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-unit">BTC/USD</div>
          <div className="font-data-mono text-[16px] leading-[24px] font-medium text-on-background">$68,420</div>
          <div className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-primary mt-unit flex items-center">
            <span className="material-symbols-outlined text-[14px]">trending_up</span> +2.14%
          </div>
        </div>
        <div className="bg-surface-container/50 p-md rounded-lg border border-white/5">
          <div className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-unit">USD/IDR</div>
          <div className="font-data-mono text-[16px] leading-[24px] font-medium text-on-background">16,240</div>
          <div className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-error mt-unit flex items-center">
            <span className="material-symbols-outlined text-[14px]">trending_down</span> -0.15%
          </div>
        </div>
      </div>
      <p className="relative z-10 font-body-md text-[16px] leading-[24px] text-on-surface-variant leading-relaxed">
        Markets opened strong driven by tech sector rallies in US sessions. Local banking stocks show resilience ahead of the upcoming BI rate decision. Crypto markets continue their bullish momentum following institutional ETF inflows. Consider taking minor profits on heavily weighted tech positions to balance portfolio risk.
      </p>
    </div>
  );
}
