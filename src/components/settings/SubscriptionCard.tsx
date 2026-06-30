export default function SubscriptionCard() {
  return (
    <section className="bg-surface-container-low/60 backdrop-blur-md border border-outline-variant/30 border-t-outline-variant/60 rounded-xl p-lg relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent -z-10"></div>
      <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-surface mb-md flex items-center gap-sm">
        <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
        Subscription
      </h3>
      <div className="flex items-end gap-sm mb-md">
        <span className="font-display-md text-[36px] leading-[44px] tracking-[-0.02em] font-bold text-on-surface leading-none">Pro</span>
        <span className="font-body-sm text-[14px] leading-[20px] text-primary-fixed-dim bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20 mb-1">Active</span>
      </div>
      <ul className="space-y-2 mb-lg">
        <li className="flex items-start gap-sm font-body-sm text-[14px] leading-[20px] text-on-surface-variant">
          <span className="material-symbols-outlined text-primary text-[16px] mt-0.5">check</span>
          Unlimited Automated Executions
        </li>
        <li className="flex items-start gap-sm font-body-sm text-[14px] leading-[20px] text-on-surface-variant">
          <span className="material-symbols-outlined text-primary text-[16px] mt-0.5">check</span>
          Advanced Risk Modeling
        </li>
        <li className="flex items-start gap-sm font-body-sm text-[14px] leading-[20px] text-on-surface-variant">
          <span className="material-symbols-outlined text-primary text-[16px] mt-0.5">check</span>
          Priority Support Routing
        </li>
      </ul>
      <div className="flex gap-sm">
        <button className="flex-1 py-2 rounded-lg border border-outline-variant/50 text-on-surface font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold hover:bg-white/5 transition-colors">Manage Billing</button>
        <button className="flex-1 py-2 rounded-lg bg-surface-container-highest text-on-surface font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold hover:bg-surface-bright transition-colors">Upgrade Plan</button>
      </div>
    </section>
  );
}
