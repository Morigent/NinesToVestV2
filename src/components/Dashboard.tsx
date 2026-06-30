import HeroCard from './HeroCard';
import AlertCard from './AlertCard';
import DcaCard from './DcaCard';
import BriefingCard from './BriefingCard';
import ReportCard from './ReportCard';

export default function Dashboard() {
  return (
    <>
      {/* Header Section */}
      <header className="flex justify-between items-center w-full mb-xl">
        <div>
          <h1 className="font-headline-lg text-[28px] leading-[36px] tracking-[-0.01em] font-semibold text-on-background">Selamat pagi, Yossua 👋</h1>
          <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant mt-xs">Here is your daily financial overview.</p>
        </div>
        <div className="flex items-center gap-md">
          <button className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10">
            <img 
              alt="User Avatar" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA26BIJveSFV-NcWzf9UneBFSjSE-XJN28oBhjbZVSxFX_QAU-NYDgw6Q9oDnkKQTJ11uYTXhTVufMBuXmYBowVW-PbAUGgwfXQO18YA5Kgp0C_4Hq8mgoYm676YaA4rna7G7XgkWLVijsH8d5bi4UMOmwLk5TJw0bBQfm4Sb0oJzX8zsXGWIrB1sr6xBODrgimuSUa0t1Luyf4_70A_KL3A-8fMUgkP2wxDcx9RN6Gll6RKi17bns2lbNUfrQ_dlEzN7HSAK_WFkk"
            />
          </div>
        </div>
      </header>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
        <HeroCard />
        
        {/* Alert & Next Action Stack - spans 4 cols on desktop */}
        <div className="col-span-1 md:col-span-4 flex flex-col gap-lg">
          <AlertCard />
          <DcaCard />
        </div>
        
        <BriefingCard />
        <ReportCard />
      </div>
    </>
  );
}
