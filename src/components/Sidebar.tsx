import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Sidebar() {
  const location = useLocation();
  const path = location.pathname;
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <nav className="hidden md:flex flex-col h-full fixed left-0 top-0 w-sidebar-width bg-surface-container-lowest border-r border-white/5 z-40">
      <div className="px-lg py-xl">
        <div className="font-headline-lg text-[28px] leading-[36px] tracking-[-0.01em] font-bold text-primary mb-2">
          NineToVest
        </div>
        <div className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant">
          The Quiet Expert
        </div>
      </div>
      <div className="flex-1 px-sm py-md space-y-unit">
        {/* Active Nav Item */}
        <a className={`group flex items-center px-lg py-md cursor-pointer rounded-r-lg transition-all ${path === '/dashboard' ? 'text-primary border-r-2 border-primary bg-primary/5' : 'text-on-surface-variant hover:bg-white/5'}`} href="#/dashboard">
          <span className="material-symbols-outlined mr-md">dashboard</span>
          <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold">Dashboard</span>
        </a>
        <a className={`group flex items-center px-lg py-md cursor-pointer rounded-r-lg transition-all ${path === '/portfolio' ? 'text-primary border-r-2 border-primary bg-primary/5' : 'text-on-surface-variant hover:bg-white/5'}`} href="#/portfolio">
          <span className="material-symbols-outlined mr-md">pie_chart</span>
          <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold">Portfolio</span>
        </a>
        <a className={`group flex items-center px-lg py-md cursor-pointer rounded-r-lg transition-all ${path === '/dca' ? 'text-primary border-r-2 border-primary bg-primary/5' : 'text-on-surface-variant hover:bg-white/5'}`} href="#/dca">
          <span className="material-symbols-outlined mr-md">schedule</span>
          <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold">DCA Scheduler</span>
        </a>
        <a className={`group flex items-center px-lg py-md cursor-pointer rounded-r-lg transition-all ${path === '/briefing' ? 'text-primary border-r-2 border-primary bg-primary/5' : 'text-on-surface-variant hover:bg-white/5'}`} href="#/briefing">
          <span className="material-symbols-outlined mr-md">article</span>
          <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold">Daily Briefing</span>
        </a>
      </div>
      <div className="px-sm py-md border-t border-white/5 space-y-unit">
        <a className={`group flex items-center px-lg py-md cursor-pointer rounded-r-lg transition-all ${path === '/settings' ? 'text-primary border-r-2 border-primary bg-primary/5' : 'text-on-surface-variant hover:bg-white/5'}`} href="#/settings">
          <span className="material-symbols-outlined mr-md">settings</span>
          <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold">Settings</span>
        </a>
      </div>
      {/* Profile Section */}
      <div className="p-sm border-t border-white/5 mt-auto relative">
        <div 
          className="flex items-center px-md py-sm cursor-pointer hover:bg-white/5 transition-all rounded-lg gap-md"
          onClick={() => setProfileOpen(!profileOpen)}
        >
          <span className="material-symbols-outlined text-[32px] text-on-surface-variant">account_circle</span>
          <div className="flex flex-col flex-1">
            <span className="font-label-md text-[12px] font-semibold text-on-surface">Alex Investor</span>
            <span className="text-[10px] text-on-surface-variant">alex@example.com</span>
          </div>
          <span className="material-symbols-outlined text-on-surface-variant text-[16px]">expand_less</span>
        </div>
        
        {profileOpen && (
          <div className="absolute bottom-[100%] left-sm right-sm mb-2 bg-surface-container-high border border-white/10 rounded-lg shadow-lg py-sm z-50 flex flex-col">
            <button 
              className="w-full text-left px-md py-sm font-label-md text-[12px] text-error hover:bg-white/5 transition-colors flex items-center gap-sm"
              onClick={() => {
                setProfileOpen(false);
                navigate('/signin');
              }}
            >
              <span className="material-symbols-outlined text-[16px]">logout</span>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
