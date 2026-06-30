import ToggleSwitch from '../ui/ToggleSwitch';

export default function DcaEngine() {
  return (
    <section className="bg-surface-container-low/60 backdrop-blur-md border border-outline-variant/30 border-t-outline-variant/60 rounded-xl p-lg flex flex-col relative">
      {/* Subtle glass highlight */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none rounded-xl"></div>
      <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-surface mb-md flex items-center gap-sm">
        <span className="material-symbols-outlined text-primary text-[20px]">currency_exchange</span>
        DCA Engine
      </h3>
      <div className="space-y-lg flex-1">
        {/* Toggle Row */}
        <div className="flex items-center justify-between bg-surface-container/50 p-md rounded-lg border border-outline-variant/20">
          <div>
            <div className="font-body-md text-[16px] leading-[24px] text-on-surface font-medium">Auto-Execution</div>
            <div className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant text-[12px] mt-0.5">Run schedule automatically</div>
          </div>
          <ToggleSwitch initialChecked={true} />
        </div>
        {/* Frequency Selection */}
        <div>
          <label className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant block mb-2">Default Frequency</label>
          <div className="grid grid-cols-3 gap-sm">
            <button className="py-1.5 px-2 rounded-md border border-outline-variant/30 text-on-surface-variant font-body-sm text-[14px] leading-[20px] hover:bg-surface-container-highest transition-colors">Daily</button>
            <button className="py-1.5 px-2 rounded-md border border-primary/50 bg-primary/10 text-primary font-body-sm text-[14px] leading-[20px] font-medium">Weekly</button>
            <button className="py-1.5 px-2 rounded-md border border-outline-variant/30 text-on-surface-variant font-body-sm text-[14px] leading-[20px] hover:bg-surface-container-highest transition-colors">Monthly</button>
          </div>
        </div>
        {/* Funding Source */}
        <div>
          <label className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant block mb-2">Funding Source</label>
          <div className="flex items-center justify-between p-sm border border-outline-variant/30 rounded-lg bg-surface-container/30">
            <div className="flex items-center gap-md">
              <div className="w-8 h-8 rounded bg-surface-container-highest flex items-center justify-center border border-white/5">
                <span className="material-symbols-outlined text-on-surface text-[18px]">account_balance</span>
              </div>
              <div>
                <div className="font-body-sm text-[14px] leading-[20px] text-on-surface font-medium">Chase Checking</div>
                <div className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant text-[11px]">**** 4829</div>
              </div>
            </div>
            <button className="text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[18px]">swap_horiz</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
