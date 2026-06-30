import AllocationSection from '../components/portfolio/AllocationSection';
import InstrumentTable from '../components/portfolio/InstrumentTable';
import PerformanceSection from '../components/portfolio/PerformanceSection';

export default function Portfolio() {
  return (
    <div className="flex flex-col gap-lg py-xl">
      <AllocationSection />
      <InstrumentTable />
      <PerformanceSection />
    </div>
  );
}
