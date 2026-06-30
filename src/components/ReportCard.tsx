export default function ReportCard() {
  return (
    <div className="col-span-1 md:col-span-6 glass-card rounded-xl p-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-md">
      <div>
        <div className="flex items-center gap-sm mb-xs">
          <span className="material-symbols-outlined text-on-surface-variant">description</span>
          <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-background">Laporan Juni 2026</h3>
        </div>
        <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">Monthly performance summary available.</p>
      </div>
      <button className="bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary px-lg py-sm rounded-lg font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold transition-colors flex items-center w-full sm:w-auto justify-center">
        <span className="material-symbols-outlined mr-xs text-[18px]">summarize</span>
        Rekap
      </button>
    </div>
  );
}
