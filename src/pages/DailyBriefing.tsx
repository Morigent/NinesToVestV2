import MarketSummary from '../components/briefing/MarketSummary';
import PersonalizedInsights from '../components/briefing/PersonalizedInsights';
import NewsFeed from '../components/briefing/NewsFeed';
import EconomicCalendar from '../components/briefing/EconomicCalendar';

export default function DailyBriefing() {
  return (
    <div className="flex flex-col gap-lg py-xl">
      {/* Header & Navigation */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-sm md:mb-xl gap-md">
        <div>
          <h1 className="font-display-md text-[36px] leading-[44px] tracking-[-0.02em] font-bold text-on-background">📰 Briefing — 30 Juni 2026</h1>
          <p className="font-body-md text-[16px] leading-[24px] text-on-surface-variant mt-xs">Curated financial intelligence for your portfolio.</p>
        </div>
        <div className="flex bg-surface-container-high rounded-full p-unit border border-white/5 shrink-0 self-start md:self-auto overflow-x-auto max-w-full">
          <button className="px-md py-sm rounded-full text-on-surface-variant font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold hover:text-on-background transition-colors flex items-center gap-xs whitespace-nowrap">
            <span className="material-symbols-outlined text-[16px]">chevron_left</span> Yesterday
          </button>
          <button className="px-md py-sm rounded-full bg-surface-variant text-on-background font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold border border-white/5 whitespace-nowrap">
            Today
          </button>
          <button className="px-md py-sm rounded-full text-on-surface-variant font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold hover:text-on-background transition-colors flex items-center gap-xs whitespace-nowrap">
            Tomorrow <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          </button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
        {/* Main Column (Left) */}
        <div className="md:col-span-8 flex flex-col gap-lg">
          <MarketSummary />
          <PersonalizedInsights />
          <NewsFeed />
        </div>
        
        {/* Side Column (Right) */}
        <div className="md:col-span-4 flex flex-col gap-lg">
          <EconomicCalendar />
        </div>
      </div>
    </div>
  );
}
