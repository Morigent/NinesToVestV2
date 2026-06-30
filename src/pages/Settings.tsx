import ProfileCard from '../components/settings/ProfileCard';
import SubscriptionCard from '../components/settings/SubscriptionCard';
import InvestmentPreferences from '../components/settings/InvestmentPreferences';
import DcaEngine from '../components/settings/DcaEngine';
import AlertsReports from '../components/settings/AlertsReports';

export default function Settings() {
  return (
    <div className="flex flex-col gap-lg pb-xl relative z-0">
      {/* Ambient Background Glow (restricted to this page) */}
      <div className="absolute top-0 left-1/4 w-1/2 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      {/* Page Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-sm md:mb-md gap-md mt-lg md:mt-0">
        <div>
          <h2 className="font-headline-lg text-[28px] leading-[36px] tracking-[-0.01em] font-semibold text-on-surface">Platform Settings</h2>
          <p className="text-on-surface-variant font-body-sm text-[14px] leading-[20px] mt-1">Manage your account, preferences, and automated executions.</p>
        </div>
        <button className="bg-primary text-on-primary font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold px-lg py-2.5 rounded-lg hover:bg-primary-fixed shadow-[0_4px_12px_rgba(78,222,163,0.15)] transition-all active:scale-95 shrink-0">
          Save Changes
        </button>
      </header>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
        {/* LEFT COLUMN */}
        <div className="md:col-span-12 lg:col-span-4 flex flex-col gap-lg">
          <ProfileCard />
          <SubscriptionCard />
        </div>

        {/* RIGHT COLUMN */}
        <div className="md:col-span-12 lg:col-span-8 flex flex-col gap-lg">
          {/* Investment & DCA Row */}
          <div className="grid grid-cols-1 gap-lg md:grid-cols-2">
            <InvestmentPreferences />
            <DcaEngine />
          </div>
          
          {/* Notifications Card */}
          <AlertsReports />
        </div>
      </div>
    </div>
  );
}
