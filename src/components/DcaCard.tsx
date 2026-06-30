export default function DcaCard() {
  return (
    <div className="glass-card rounded-xl p-md flex-1 flex flex-col justify-center">
      <div className="flex items-center gap-sm mb-sm text-secondary-container">
        <span className="material-symbols-outlined">calendar_month</span>
        <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold uppercase">Next DCA</span>
      </div>
      <p className="font-body-md text-[16px] leading-[24px] text-on-background">
        Scheduled buy for <span className="font-semibold text-primary">S&P 500</span> in <span className="text-secondary-container font-semibold">3 hari lagi</span>.
      </p>
    </div>
  );
}
