export default function ProfileCard() {
  return (
    <section className="bg-surface-container-low/60 backdrop-blur-md border border-outline-variant/30 border-t-outline-variant/60 rounded-xl p-lg relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-fixed/5 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
      <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-surface mb-md flex items-center gap-sm">
        <span className="material-symbols-outlined text-primary text-[20px]">person</span>
        Profile
      </h3>
      <div className="flex items-center gap-md mb-lg">
        <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-surface-container-highest shrink-0">
          <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQAN6a7dx8JBPz8-kvcftofVzQFrfmNacV-UObzyBRmypJBvHOUDRU1qtaim6T7JQd5HKp-ItAdhp6k71p8VRl0uLVk7qXenAEr7SX9gC0DsYAEvz-f7Vp57oxogJOWWLVrdaslDwmAZ3WF9PsNqcR5GtwGa9oObha3tlLpIZyC-Gy8TdzyGkSXQuh52qHR7Go4S-hIM-j_dd_4jLG738dRhPGWd10qfRjU2-mBTnim-M7zrPChpA6ou8-P_pydVg-zQi-O9xayqc" alt="Profile" />
          <button className="absolute inset-0 bg-background/60 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity backdrop-blur-sm cursor-pointer">
            <span className="material-symbols-outlined text-on-surface text-[20px]">edit</span>
          </button>
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-body-lg text-[18px] leading-[28px] text-on-surface truncate">Elias Vance</div>
          <div className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant truncate">elias.vance@example.com</div>
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <label className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant block mb-1">Display Name</label>
          <input className="w-full bg-surface-container/50 border border-outline-variant/40 rounded-lg px-sm py-2 text-on-surface font-body-sm text-[14px] leading-[20px] focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/50 transition-colors" type="text" defaultValue="Elias Vance" />
        </div>
        <button className="w-full py-2 px-md rounded-lg border border-outline-variant/50 text-on-surface font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold hover:bg-white/5 transition-colors flex items-center justify-center gap-sm">
          <span className="material-symbols-outlined text-[16px]">lock_reset</span>
          Change Password
        </button>
      </div>
    </section>
  );
}
