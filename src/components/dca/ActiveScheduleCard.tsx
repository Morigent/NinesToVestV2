export default function ActiveScheduleCard() {
  return (
    <section className="xl:col-span-8 bg-surface-container-low border border-white/5 rounded-xl p-lg relative overflow-hidden flex flex-col">
      {/* Subtle Top Lighting effect via CSS border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="flex flex-col sm:flex-row justify-between items-start mb-xl gap-md">
        <div className="flex items-center gap-sm">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
            <span className="material-symbols-outlined text-primary">event_repeat</span>
          </div>
          <div>
            <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-surface">Primary Allocation Plan</h3>
            <div className="flex items-center gap-xs mt-unit">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-primary">Active</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-sm self-stretch sm:self-auto">
          <button className="flex-1 sm:flex-none justify-center px-md py-sm rounded-lg bg-white/5 border border-white/15 font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface hover:bg-white/10 transition-colors flex items-center gap-xs">
            <span className="material-symbols-outlined text-[16px]">pause</span> Pause
          </button>
          <button className="flex-1 sm:flex-none justify-center px-md py-sm rounded-lg bg-primary text-on-primary font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold hover:bg-primary-container transition-colors flex items-center gap-xs shadow-[0_0_15px_rgba(78,222,163,0.3)]">
            <span className="material-symbols-outlined text-[16px]">edit</span> Edit
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-xl mb-xl">
        <div>
          <p className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-unit uppercase tracking-widest">Commitment</p>
          <div className="flex items-baseline gap-sm">
            <span className="font-display-md text-[36px] leading-[44px] tracking-[-0.02em] font-bold text-on-surface">Rp 500.000</span>
            <span className="font-body-md text-[16px] leading-[24px] text-on-surface-variant">/ minggu</span>
          </div>
          <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant mt-xs flex items-center gap-xs">
            <span className="material-symbols-outlined text-[14px]">calendar_today</span> Setiap Senin
          </p>
        </div>
        <div className="md:text-right">
          <p className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-unit uppercase tracking-widest">Next Execution</p>
          <span className="font-headline-lg text-[28px] leading-[36px] tracking-[-0.01em] font-semibold text-on-surface block">Sen, 7 Jul 2026</span>
          <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant mt-xs">Estimated processing at 09:00 WIB</p>
        </div>
      </div>
      
      {/* Allocation Breakdown */}
      <div className="mt-auto border-t border-white/5 pt-lg">
        <p className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-md uppercase tracking-widest">Instrument Allocation</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
          {/* BTC */}
          <div className="bg-surface rounded-lg p-sm border border-white/5 relative overflow-hidden group hover:border-white/20 transition-colors">
            <div className="absolute bottom-0 left-0 h-[2px] bg-primary w-[40%]"></div>
            <div className="flex justify-between items-center mb-xs">
              <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">BTC</span>
              <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-primary bg-primary/10 px-xs py-[2px] rounded">40%</span>
            </div>
            <span className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">Rp 200.000</span>
          </div>
          {/* BBRI */}
          <div className="bg-surface rounded-lg p-sm border border-white/5 relative overflow-hidden group hover:border-white/20 transition-colors">
            <div className="absolute bottom-0 left-0 h-[2px] bg-secondary w-[25%]"></div>
            <div className="flex justify-between items-center mb-xs">
              <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">BBRI</span>
              <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-secondary bg-secondary/10 px-xs py-[2px] rounded">25%</span>
            </div>
            <span className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">Rp 125.000</span>
          </div>
          {/* BBCA */}
          <div className="bg-surface rounded-lg p-sm border border-white/5 relative overflow-hidden group hover:border-white/20 transition-colors">
            <div className="absolute bottom-0 left-0 h-[2px] bg-secondary-container w-[20%]"></div>
            <div className="flex justify-between items-center mb-xs">
              <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">BBCA</span>
              <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-secondary-container bg-secondary-container/10 px-xs py-[2px] rounded">20%</span>
            </div>
            <span className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">Rp 100.000</span>
          </div>
          {/* ETH */}
          <div className="bg-surface rounded-lg p-sm border border-white/5 relative overflow-hidden group hover:border-white/20 transition-colors">
            <div className="absolute bottom-0 left-0 h-[2px] bg-tertiary w-[15%]"></div>
            <div className="flex justify-between items-center mb-xs">
              <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">ETH</span>
              <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-tertiary bg-tertiary/10 px-xs py-[2px] rounded">15%</span>
            </div>
            <span className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">Rp 75.000</span>
          </div>
        </div>
      </div>
    </section>
  );
}
