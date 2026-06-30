export default function HistoryTimeline() {
  return (
    <section className="bg-surface border border-white/5 rounded-xl p-lg w-full">
      <div className="flex justify-between items-end mb-xl border-b border-white/5 pb-md">
        <div>
          <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-surface mb-unit">History DCA</h3>
          <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">Chronological ledger of executed allocations.</p>
        </div>
        <button className="text-primary hover:text-primary-container font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold transition-colors flex items-center gap-xs">
          View All <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
        </button>
      </div>
      
      {/* Timeline Container */}
      <div className="ml-sm md:ml-lg pl-xl relative border-l border-white/10 space-y-xl py-md">
        
        {/* Timeline Item 1 */}
        <div className="relative group">
          {/* Dot */}
          <div className="absolute -left-[33px] top-[4px] w-4 h-4 rounded-full bg-secondary ring-[6px] ring-surface group-hover:scale-125 transition-transform z-10 shadow-[0_0_10px_rgba(173,198,255,0.4)]"></div>
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-md bg-surface-container-lowest border border-white/5 rounded-lg p-md hover:bg-surface-container-low transition-colors">
            <div className="flex items-start gap-md w-full lg:w-[250px] shrink-0">
              <div className="w-8 h-8 rounded bg-secondary/10 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
              </div>
              <div className="flex flex-col">
                <div className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-unit">Sen, 30 Jun 2026</div>
                <div className="font-headline-sm text-[16px] font-semibold text-on-surface">Executed</div>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-md">
              <div className="flex flex-col">
                <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">Instrument</span>
                <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">BTC</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">Price</span>
                <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">Rp 980M</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">Amount</span>
                <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">0.000204</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">Value</span>
                <span className="font-data-mono text-[16px] leading-[24px] font-medium text-primary">Rp 200.000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Item 2 */}
        <div className="relative group">
          <div className="absolute -left-[33px] top-[4px] w-4 h-4 rounded-full bg-secondary/50 ring-[6px] ring-surface group-hover:scale-125 transition-transform z-10"></div>
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-md bg-surface-container-lowest border border-white/5 rounded-lg p-md hover:bg-surface-container-low transition-colors">
            <div className="flex items-start gap-md w-full lg:w-[250px] shrink-0">
              <div className="w-8 h-8 rounded bg-secondary/5 flex items-center justify-center shrink-0 border border-white/5">
                <span className="material-symbols-outlined text-secondary/50 text-[18px]">check_circle</span>
              </div>
              <div className="flex flex-col">
                <div className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-unit">Sen, 23 Jun 2026</div>
                <div className="font-headline-sm text-[16px] font-semibold text-on-surface">Executed</div>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-md opacity-80">
              <div className="flex flex-col">
                <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">Instrument</span>
                <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">BBRI</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">Price</span>
                <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">Rp 1.905</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">Amount</span>
                <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">65 lembar</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">Value</span>
                <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">Rp 123.825</span>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Item 3 */}
        <div className="relative group">
          <div className="absolute -left-[33px] top-[4px] w-4 h-4 rounded-full bg-secondary/30 ring-[6px] ring-surface group-hover:scale-125 transition-transform z-10"></div>
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-md bg-surface-container-lowest border border-white/5 rounded-lg p-md hover:bg-surface-container-low transition-colors">
            <div className="flex items-start gap-md w-full lg:w-[250px] shrink-0">
              <div className="w-8 h-8 rounded bg-secondary/5 flex items-center justify-center shrink-0 border border-white/5">
                <span className="material-symbols-outlined text-secondary/30 text-[18px]">check_circle</span>
              </div>
              <div className="flex flex-col">
                <div className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-unit">Sen, 23 Jun 2026</div>
                <div className="font-headline-sm text-[16px] font-semibold text-on-surface opacity-70">Executed</div>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-md opacity-60">
              <div className="flex flex-col">
                <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">Instrument</span>
                <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">BTC</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">Price</span>
                <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">Rp 975M</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">Amount</span>
                <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">0.000205</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-wider">Value</span>
                <span className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface">Rp 200.000</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
