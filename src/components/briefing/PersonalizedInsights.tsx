export default function PersonalizedInsights() {
  return (
    <div className="glass-card rounded-xl p-lg border-l-[3px] border-l-primary">
      <h2 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-background flex items-center gap-sm mb-md">
        <span className="material-symbols-outlined text-primary">target</span> Relevan untuk Portofoliomu
      </h2>
      <div className="bg-surface-container-high/50 p-md rounded-lg border border-white/5 flex gap-md items-start">
        <div className="w-[48px] h-[48px] rounded-full bg-primary/20 flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-primary">trending_up</span>
        </div>
        <div>
          <h3 className="font-data-mono text-[16px] leading-[24px] font-medium text-on-background mb-xs">BBRI Analyst Upgrade</h3>
          <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">Multiple top-tier analysts have upgraded BBRI price targets following stronger-than-expected Q2 NIM margins. This directly impacts your 15% holding in the financial sector.</p>
          <button className="mt-sm font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-primary flex items-center gap-xs hover:underline">
            Review Position <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
}
