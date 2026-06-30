import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="md:hidden fixed top-0 w-full z-50 flex justify-between items-center px-lg py-md bg-background/80 backdrop-blur-md">
      <div className="font-display-md text-[36px] leading-[44px] tracking-[-0.02em] font-bold text-primary">
        NineToVest
      </div>
      <div className="flex items-center gap-md text-on-surface-variant relative">
        <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors active:scale-95">
          notifications
        </span>
        <div className="relative">
          <span 
            className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors active:scale-95"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            account_circle
          </span>
          {profileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-surface-container-high border border-white/10 rounded-lg shadow-lg py-sm z-50 flex flex-col">
              <div className="px-md py-sm border-b border-white/5">
                <div className="font-label-md text-[12px] font-semibold text-on-surface">Alex Investor</div>
                <div className="text-[10px] text-on-surface-variant">alex@example.com</div>
              </div>
              <button 
                className="w-full text-left px-md py-sm font-label-md text-[12px] text-error hover:bg-white/5 transition-colors flex items-center gap-sm mt-xs"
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
      </div>
    </header>
  );
}
