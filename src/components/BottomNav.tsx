import { useLocation } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();
  const path = location.pathname;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-[64px] pb-safe bg-surface-container/90 backdrop-blur-xl shadow-[0_-8px_32px_rgba(0,0,0,0.4)] rounded-t-xl border-t border-white/10">
      <a className={`flex-1 py-sm flex flex-col items-center justify-center transition-colors ${path === '/dashboard' ? 'text-primary' : 'text-on-surface-variant active:bg-white/5 rounded-xl'}`} href="#/dashboard">
        <span className="material-symbols-outlined" style={path === '/dashboard' ? { fontVariationSettings: "'FILL' 1" } : {}}>home</span>
        <span className="font-label-md text-[10px] mt-xs font-semibold tracking-[0.05em]">Home</span>
      </a>
      <a className={`flex-1 py-sm flex flex-col items-center justify-center transition-colors ${path === '/portfolio' ? 'text-primary' : 'text-on-surface-variant active:bg-white/5 rounded-xl'}`} href="#/portfolio">
        <span className="material-symbols-outlined" style={path === '/portfolio' ? { fontVariationSettings: "'FILL' 1" } : {}}>account_balance_wallet</span>
        <span className="font-label-md text-[10px] mt-xs font-semibold tracking-[0.05em]">Portfolio</span>
      </a>
      <a className={`flex-1 py-sm flex flex-col items-center justify-center transition-colors ${path === '/dca' ? 'text-primary' : 'text-on-surface-variant active:bg-white/5 rounded-xl'}`} href="#/dca">
        <span className="material-symbols-outlined" style={path === '/dca' ? { fontVariationSettings: "'FILL' 1" } : {}}>event_repeat</span>
        <span className="font-label-md text-[10px] mt-xs font-semibold tracking-[0.05em]">DCA</span>
      </a>
      <a className={`flex-1 py-sm flex flex-col items-center justify-center transition-colors ${path === '/briefing' ? 'text-primary' : 'text-on-surface-variant active:bg-white/5 rounded-xl'}`} href="#/briefing">
        <span className="material-symbols-outlined" style={path === '/briefing' ? { fontVariationSettings: "'FILL' 1" } : {}}>newspaper</span>
        <span className="font-label-md text-[10px] mt-xs font-semibold tracking-[0.05em]">Briefing</span>
      </a>
    </nav>
  );
}
