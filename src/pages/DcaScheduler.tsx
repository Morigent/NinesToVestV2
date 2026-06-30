import ActiveScheduleCard from '../components/dca/ActiveScheduleCard';
import ExecutionPreview from '../components/dca/ExecutionPreview';
import HistoryTimeline from '../components/dca/HistoryTimeline';

export default function DcaScheduler() {
  return (
    <div className="flex flex-col gap-lg py-xl">
      {/* Page Header */}
      <div className="mb-sm mt-md">
        <h2 className="font-display-md text-[36px] leading-[44px] tracking-[-0.02em] font-bold text-on-surface mb-xs">DCA Scheduler</h2>
        <p className="font-body-md text-[16px] leading-[24px] text-on-surface-variant">Manage and monitor your automated wealth accumulation strategies.</p>
      </div>

      {/* Top & Middle Section Bento Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-lg w-full mb-lg">
        <ActiveScheduleCard />
        <ExecutionPreview />
      </div>

      {/* Bottom Section: History DCA Timeline */}
      <HistoryTimeline />
    </div>
  );
}
