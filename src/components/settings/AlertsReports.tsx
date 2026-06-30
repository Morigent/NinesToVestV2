import ToggleSwitch from '../ui/ToggleSwitch';

export default function AlertsReports() {
  return (
    <section className="bg-surface-container-low/60 backdrop-blur-md border border-outline-variant/30 border-t-outline-variant/60 rounded-xl p-lg">
      <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-surface mb-md flex items-center gap-sm">
        <span className="material-symbols-outlined text-primary text-[20px]">campaign</span>
        Alerts &amp; Reports
      </h3>
      <div className="divide-y divide-outline-variant/20">
        {/* Notification Item */}
        <div className="py-md flex items-center justify-between first:pt-0">
          <div className="pr-md">
            <div className="font-body-md text-[16px] leading-[24px] text-on-surface font-medium">Portfolio Drift Alerts</div>
            <div className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant mt-0.5">Notify me when asset allocation deviates by &gt; 5% from target.</div>
          </div>
          <ToggleSwitch initialChecked={true} />
        </div>
        {/* Notification Item */}
        <div className="py-md flex items-center justify-between">
          <div className="pr-md">
            <div className="font-body-md text-[16px] leading-[24px] text-on-surface font-medium">DCA Confirmations</div>
            <div className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant mt-0.5">Email receipts immediately after automated purchases execute.</div>
          </div>
          <ToggleSwitch initialChecked={false} />
        </div>
        {/* Notification Item */}
        <div className="py-md flex items-center justify-between pb-0">
          <div className="pr-md">
            <div className="font-body-md text-[16px] leading-[24px] text-on-surface font-medium">Daily Briefing</div>
            <div className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant mt-0.5">Receive the AI-generated morning market summary via email.</div>
          </div>
          <ToggleSwitch initialChecked={true} />
        </div>
      </div>
    </section>
  );
}
