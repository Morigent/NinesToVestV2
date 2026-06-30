export default function ExecutionPreview() {
  return (
    <section className="xl:col-span-4 bg-surface-container/40 backdrop-blur-xl border border-white/10 rounded-xl p-lg flex flex-col shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      <div className="flex items-center gap-sm mb-lg">
        <span className="material-symbols-outlined text-on-surface-variant">preview</span>
        <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-surface">Execution Preview</h3>
      </div>
      
      <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant mb-md">
        Simulated transaction logic based on current market parameters for <span className="font-data-mono text-[16px] font-medium text-secondary">BBRI</span>.
      </p>
      
      <div className="bg-surface-dim border border-white/5 rounded-lg p-md font-data-mono text-[16px] leading-[24px] font-medium text-on-surface mb-auto shadow-inner">
        <div className="flex items-center gap-sm text-on-surface-variant text-[12px] mb-xs border-b border-white/5 pb-unit">
          <span className="material-symbols-outlined text-[14px]">terminal</span> SYSTEM.OUT
        </div>
        <span className="text-secondary-fixed">Beli</span> BBRI <span className="text-primary">65 lembar</span> @ Rp1.920<br />
        <span className="text-on-surface-variant">Total:</span> Rp124.800
        <div className="w-full h-[1px] bg-white/5 my-sm"></div>
        <span className="text-on-surface-variant text-[12px] block animate-pulse">Waiting for market open...</span>
      </div>
      
      {/* Notification Toggles */}
      <div className="mt-lg border-t border-white/5 pt-md space-y-md">
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface">Browser Alerts</span>
            <span className="font-body-sm text-[11px] text-on-surface-variant">Real-time execution status</span>
          </div>
          {/* Toggle Switch */}
          <label className="relative inline-flex items-center cursor-pointer">
            <input defaultChecked className="sr-only peer" type="checkbox" value="" />
            <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-on-surface after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface">Email Summary</span>
            <span className="font-body-sm text-[11px] text-on-surface-variant">Weekly allocation digest</span>
          </div>
          {/* Toggle Switch */}
          <label className="relative inline-flex items-center cursor-pointer">
            <input className="sr-only peer" type="checkbox" value="" />
            <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-on-surface after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
      </div>
    </section>
  );
}
