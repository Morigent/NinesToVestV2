import { useEffect, useRef } from 'react';
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip } from 'chart.js';

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip);

export default function HeroCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }
    
    // Create a gradient for the area chart
    let gradient = ctx.createLinearGradient(0, 0, 0, 150);
    gradient.addColorStop(0, 'rgba(78, 222, 163, 0.2)'); // primary color low opacity
    gradient.addColorStop(1, 'rgba(78, 222, 163, 0)');

    const data = [10.2, 10.5, 10.3, 10.8, 11.1, 11.0, 11.5, 11.4, 11.8, 12.0, 12.2, 12.1, 12.45];
    const labels = ['1','2','3','4','5','6','7','8','9','10','11','12','30'];

    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Total Aset',
          data: data,
          borderColor: '#4edea3',
          borderWidth: 1.5,
          backgroundColor: gradient,
          fill: true,
          pointRadius: 0,
          pointHoverRadius: 4,
          pointHoverBackgroundColor: '#4edea3',
          pointHoverBorderColor: '#fff',
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: 'rgba(14, 21, 17, 0.9)',
            titleColor: '#bbcabf',
            bodyColor: '#4edea3',
            borderColor: 'rgba(255,255,255,0.1)',
            borderWidth: 1,
            padding: 8,
            displayColors: false,
            callbacks: {
              label: function(context) {
                return 'Rp ' + context.parsed.y + 'M';
              }
            }
          }
        },
        scales: {
          x: { display: false },
          y: { display: false, min: 10 }
        },
        interaction: {
          mode: 'nearest',
          axis: 'x',
          intersect: false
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
    <div className="col-span-1 md:col-span-8 glass-card rounded-xl p-lg flex flex-col justify-between relative overflow-hidden group">
      {/* Subtle ambient glow on hover */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
      <div>
        <div className="flex justify-between items-start mb-md">
          <h2 className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant uppercase">Total Aset</h2>
          <div className="flex items-center bg-primary/10 text-primary px-sm py-xs rounded-full font-data-mono text-[12px] font-medium">
            <span className="material-symbols-outlined text-[16px] mr-xs" style={{ fontVariationSettings: "'wght' 700" }}>arrow_drop_up</span>
            +3.2% bulan ini
          </div>
        </div>
        <div className="font-display-lg text-[48px] leading-[56px] tracking-[-0.02em] font-bold text-on-background">
          Rp 12.450.000
        </div>
      </div>
      {/* Sparkline Chart Container */}
      <div className="h-32 w-full mt-lg relative">
        <canvas ref={canvasRef}></canvas>
      </div>
    </div>
  );
}
