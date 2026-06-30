export default function AlertCard() {
  return (
    <div className="glass-card rounded-xl p-md flex-1 flex flex-col justify-center border-t border-t-tertiary-container/30">
      <div className="flex items-center gap-sm mb-sm text-tertiary-container">
        <span className="material-symbols-outlined">warning</span>
        <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold uppercase">Drift Alert</span>
      </div>
      <p className="font-body-md text-[16px] leading-[24px] text-on-background">
        <span className="font-semibold">BTC</span> allocation is <span className="text-tertiary-container">+8%</span> above target drift.
      </p>
      <button className="mt-md font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-primary flex items-center hover:opacity-80 transition-opacity">
        Rebalance Now <span className="material-symbols-outlined ml-xs text-[16px]">arrow_forward</span>
      </button>
    </div>
  );
}
