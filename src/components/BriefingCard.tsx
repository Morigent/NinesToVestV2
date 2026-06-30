export default function BriefingCard() {
  return (
    <div className="col-span-1 md:col-span-6 glass-card rounded-xl p-lg relative overflow-hidden">
      <div className="flex items-center gap-sm mb-md">
        <span className="material-symbols-outlined text-primary">newspaper</span>
        <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-background">Daily Briefing Teaser</h3>
      </div>
      <p className="font-body-md text-[16px] leading-[24px] text-on-surface-variant line-clamp-2">
        IHSG naik 0.5% menembus level resistensi kunci, sementara BI rate diprediksi akan dipertahankan pada rapat dewan gubernur mendatang. Volatilitas pasar global masih menjadi fokus utama investor institusi.
      </p>
      <a className="inline-flex items-center mt-md font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-primary hover:underline underline-offset-4 decoration-primary/50 transition-all" href="#">
        Baca selengkapnya <span className="material-symbols-outlined ml-xs text-[16px]">arrow_forward</span>
      </a>
    </div>
  );
}
