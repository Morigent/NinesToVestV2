import { useEffect, useRef } from 'react';
import { Chart } from 'chart.js';

export default function PerformanceSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    Chart.defaults.color = '#bbcabf';
    Chart.defaults.font.family = 'Inter';

    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['1', '5', '10', '15', '20', '25', '30'],
        datasets: [
          {
            label: 'BTC',
            data: [100, 105, 102, 110, 115, 112, 120],
            borderColor: '#f7931a',
            borderWidth: 1.5,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 4
          },
          {
            label: 'ETH',
            data: [100, 98, 101, 99, 105, 103, 106],
            borderColor: '#627eea',
            borderWidth: 1.5,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 4
          },
          {
            label: 'BBCA',
            data: [100, 101, 102, 102, 103, 104, 105],
            borderColor: '#00529b',
            borderWidth: 1.5,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(26, 33, 29, 0.9)',
            borderColor: 'rgba(255,255,255,0.1)',
            borderWidth: 1
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            },
            border: {
              display: false
            },
            ticks: {
              maxTicksLimit: 7,
              color: 'rgba(187, 202, 191, 0.5)'
            }
          },
          y: {
            grid: {
              color: 'rgba(255, 255, 255, 0.05)'
            },
            border: {
              display: false
            },
            ticks: {
              display: false
            }
          }
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <section className="flex flex-col xl:flex-row gap-lg">
      {/* Performance Chart */}
      <div className="glass-panel rounded-xl p-md flex-grow min-h-[300px] flex flex-col">
        <div className="flex justify-between items-center mb-sm">
          <h3 className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant">Performance History (30D)</h3>
        </div>
        <div className="relative flex-grow w-full">
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full"></canvas>
        </div>
      </div>
      
      {/* Action Bar */}
      <div className="glass-panel rounded-xl p-md flex flex-col gap-md justify-center w-full sm:max-w-[350px] xl:w-[320px] mx-auto xl:mx-0 shrink-0 self-center xl:self-stretch">
        <h3 className="font-headline-sm text-[18px] leading-[24px] font-semibold text-on-surface mb-xs">Portfolio Actions</h3>
        <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant mb-sm">Your BTC allocation has drifted significantly above target. Consider rebalancing.</p>
        
        <button className="w-full flex items-center justify-center gap-sm bg-primary text-on-primary-fixed py-sm px-md rounded-lg font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold hover:bg-primary-fixed transition-colors active:scale-95">
          <span className="material-symbols-outlined text-[18px]">autorenew</span>
          Minta Saran Rebalance
        </button>
        
        <button className="w-full flex items-center justify-center gap-sm bg-white/5 border border-white/10 text-on-surface py-sm px-md rounded-lg font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold hover:bg-white/10 transition-colors active:scale-95">
          <span className="material-symbols-outlined text-[18px]">edit</span>
          Ubah Target Alokasi
        </button>
      </div>
    </section>
  );
}
