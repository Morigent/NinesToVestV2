import { useEffect, useRef, useState } from 'react';
import { Chart, DoughnutController, ArcElement, Tooltip } from 'chart.js';

Chart.register(DoughnutController, ArcElement, Tooltip);

const actualData = [45, 20, 25, 10];
const targetData = [37, 25, 25, 13];
const colors = ['#f7931a', '#627eea', '#00529b', '#0060a9'];

export default function AllocationSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);
  const [activeTab, setActiveTab] = useState<'actual' | 'target' | 'compare'>('actual');

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['BTC', 'ETH', 'BBCA', 'BBRI'],
        datasets: [{
          data: activeTab === 'target' ? targetData : actualData,
          backgroundColor: colors,
          borderWidth: 2,
          borderColor: '#0e1511', // Matches surface-dim background
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '75%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(26, 33, 29, 0.9)',
            titleColor: '#dde4dd',
            bodyColor: '#dde4dd',
            borderColor: 'rgba(255,255,255,0.1)',
            borderWidth: 1,
            padding: 12,
            boxPadding: 6
          }
        },
        animation: {
          animateScale: true,
          animateRotate: true
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [activeTab]);

  return (
    <section className="glass-panel rounded-xl p-lg flex flex-col lg:flex-row gap-lg items-center justify-between">
      <div className="flex-1 w-full max-w-[280px] lg:max-w-[320px] relative aspect-square mx-auto lg:mx-0">
        <canvas ref={canvasRef} className="w-full h-full"></canvas>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant">Total Value</span>
          <span className="font-headline-lg text-[24px] sm:text-[28px] leading-[36px] tracking-[-0.01em] font-bold text-on-surface">Rp 1.45B</span>
        </div>
      </div>
      <div className="flex-1 flex flex-col gap-md justify-center w-full lg:w-auto">
        <div className="flex items-center justify-between bg-surface-container-high rounded-lg p-sm">
          <button 
            className={`flex-1 py-xs px-sm rounded font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold transition-colors ${activeTab === 'actual' ? 'bg-primary text-on-primary-fixed' : 'text-on-surface-variant hover:text-on-surface'}`}
            onClick={() => setActiveTab('actual')}
          >
            Actual
          </button>
          <button 
            className={`flex-1 py-xs px-sm rounded font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold transition-colors ${activeTab === 'target' ? 'bg-primary text-on-primary-fixed' : 'text-on-surface-variant hover:text-on-surface'}`}
            onClick={() => setActiveTab('target')}
          >
            Target
          </button>
          <button 
            className={`flex-1 py-xs px-sm rounded font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold transition-colors ${activeTab === 'compare' ? 'bg-surface-variant text-on-surface' : 'text-on-surface-variant hover:text-on-surface'}`}
            onClick={() => setActiveTab('compare')}
          >
            Compare
          </button>
        </div>
        <div className="flex flex-col gap-sm">
          {/* Legend Items */}
          <div className="flex justify-between items-center text-body-sm text-[14px]">
            <div className="flex items-center gap-xs"><span className="w-3 h-3 rounded-full bg-[#f7931a]"></span><span className="text-on-surface">BTC</span></div>
            <div className="flex gap-md"><span className="text-on-surface-variant w-12 text-right">45%</span><span className="text-on-surface font-data-mono w-24 text-right">Rp 652M</span></div>
          </div>
          <div className="flex justify-between items-center text-body-sm text-[14px]">
            <div className="flex items-center gap-xs"><span className="w-3 h-3 rounded-full bg-[#627eea]"></span><span className="text-on-surface">ETH</span></div>
            <div className="flex gap-md"><span className="text-on-surface-variant w-12 text-right">20%</span><span className="text-on-surface font-data-mono w-24 text-right">Rp 290M</span></div>
          </div>
          <div className="flex justify-between items-center text-body-sm text-[14px]">
            <div className="flex items-center gap-xs"><span className="w-3 h-3 rounded-full bg-[#00529b]"></span><span className="text-on-surface">BBCA</span></div>
            <div className="flex gap-md"><span className="text-on-surface-variant w-12 text-right">25%</span><span className="text-on-surface font-data-mono w-24 text-right">Rp 362M</span></div>
          </div>
          <div className="flex justify-between items-center text-body-sm text-[14px]">
            <div className="flex items-center gap-xs"><span className="w-3 h-3 rounded-full bg-[#0060a9]"></span><span className="text-on-surface">BBRI</span></div>
            <div className="flex gap-md"><span className="text-on-surface-variant w-12 text-right">10%</span><span className="text-on-surface font-data-mono w-24 text-right">Rp 145M</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
