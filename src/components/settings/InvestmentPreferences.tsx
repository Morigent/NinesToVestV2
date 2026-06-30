export default function InvestmentPreferences() {
  return (
    <section className="bg-surface-container-low/60 backdrop-blur-md border border-outline-variant/30 border-t-outline-variant/60 rounded-xl p-lg flex flex-col">
      <div className="flex items-center justify-between mb-md">
        <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-surface flex items-center gap-sm">
          <span className="material-symbols-outlined text-primary text-[20px]">tune</span>
          Investment Preferences
        </h3>
      </div>
      <div className="mb-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant">Risk Profile</span>
          <button className="text-primary hover:text-primary-fixed text-[12px] font-semibold underline decoration-primary/30 underline-offset-2">Retake Quiz</button>
        </div>
        <div className="p-sm bg-surface-container/50 border border-outline-variant/30 rounded-lg flex items-center gap-md">
          <div className="w-10 h-10 rounded-full bg-error-container/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-error text-[20px]">local_fire_department</span>
          </div>
          <div>
            <div className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">Aggressive Growth</div>
            <div className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant text-[12px]">High volatility tolerance</div>
          </div>
        </div>
      </div>
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant">Target Allocation</span>
          <button className="text-on-surface-variant hover:text-on-surface transition-colors">
            <span className="material-symbols-outlined text-[16px]">edit</span>
          </button>
        </div>
        <div className="flex-1 border border-outline-variant/30 rounded-lg bg-surface-container/30 divide-y divide-outline-variant/20 overflow-hidden">
          {/* Asset Item */}
          <div className="flex items-center justify-between p-sm hover:bg-white/[0.02] transition-colors">
            <div className="flex items-center gap-sm">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span className="font-body-sm text-[14px] leading-[20px] text-on-surface">BTC</span>
            </div>
            <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">40.0%</span>
          </div>
          {/* Asset Item */}
          <div className="flex items-center justify-between p-sm hover:bg-white/[0.02] transition-colors">
            <div className="flex items-center gap-sm">
              <div className="w-2 h-2 rounded-full bg-secondary"></div>
              <span className="font-body-sm text-[14px] leading-[20px] text-on-surface">ETH</span>
            </div>
            <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">25.0%</span>
          </div>
          {/* Asset Item */}
          <div className="flex items-center justify-between p-sm hover:bg-white/[0.02] transition-colors">
            <div className="flex items-center gap-sm">
              <div className="w-2 h-2 rounded-full bg-tertiary"></div>
              <span className="font-body-sm text-[14px] leading-[20px] text-on-surface">SOL</span>
            </div>
            <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">15.0%</span>
          </div>
          {/* Asset Item */}
          <div className="flex items-center justify-between p-sm hover:bg-white/[0.02] transition-colors">
            <div className="flex items-center gap-sm">
              <div className="w-2 h-2 rounded-full bg-outline"></div>
              <span className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">USDC (Cash)</span>
            </div>
            <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface-variant">20.0%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
