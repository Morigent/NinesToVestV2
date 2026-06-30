export default function EconomicCalendar() {
  return (
    <div className="glass-card rounded-xl p-lg sticky top-[100px]">
      <div className="flex justify-between items-center mb-md border-b border-white/5 pb-md">
        <h2 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-background flex items-center gap-sm">
          <span className="material-symbols-outlined text-secondary">calendar_today</span> Economic Calendar
        </h2>
      </div>
      
      <ul className="space-y-md">
        <li className="relative pl-lg border-l border-white/10 pb-md">
          <div className="absolute w-[9px] h-[9px] bg-secondary rounded-full -left-[5px] top-1 shadow-[0_0_8px_rgba(173,198,255,0.6)]"></div>
          <div className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-secondary mb-unit">2 Jul — 14:00 WIB</div>
          <div className="font-data-mono text-[16px] leading-[24px] font-medium text-on-background mb-xs">Rapat Dewan Gubernur BI</div>
          <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">Consensus: Rate Hold at 6.25%.</p>
        </li>
        <li className="relative pl-lg border-l border-white/10 pb-md">
          <div className="absolute w-[9px] h-[9px] bg-secondary rounded-full -left-[5px] top-1"></div>
          <div className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-secondary mb-unit">5 Jul — 19:30 WIB</div>
          <div className="font-data-mono text-[16px] leading-[24px] font-medium text-on-background mb-xs">US Non-Farm Payrolls</div>
          <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">Expected: 190K jobs added.</p>
        </li>
        <li className="relative pl-lg border-l border-white/10">
          <div className="absolute w-[9px] h-[9px] bg-surface-variant border border-white/20 rounded-full -left-[5px] top-1"></div>
          <div className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-unit">10 Jul — 08:30 WIB</div>
          <div className="font-data-mono text-[16px] leading-[24px] font-medium text-on-surface-variant mb-xs">China CPI YoY</div>
          <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">Indicator for regional demand.</p>
        </li>
      </ul>
      
      <button className="w-full mt-md py-sm rounded-lg border border-white/10 text-on-surface-variant font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold hover:bg-white/5 transition-colors">
        View Full Calendar
      </button>
    </div>
  );
}
