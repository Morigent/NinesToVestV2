export default function InstrumentTable() {
  return (
    <section className="glass-panel rounded-xl overflow-hidden flex flex-col">
      <div className="p-md border-b border-white/5 flex justify-between items-center bg-surface-container/50">
        <h2 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-surface">Instrument Breakdown</h2>
        <button className="text-primary hover:text-primary-fixed transition-colors">
          <span className="material-symbols-outlined text-[20px]">more_vert</span>
        </button>
      </div>
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left whitespace-nowrap">
          <thead>
            <tr className="border-b border-white/5 bg-surface-container-low text-on-surface-variant font-label-md text-[12px] leading-[16px] tracking-[0.05em]">
              <th className="px-md py-sm font-semibold">Instrumen</th>
              <th className="px-md py-sm font-semibold text-right">Aktual %</th>
              <th className="px-md py-sm font-semibold text-right">Target %</th>
              <th className="px-md py-sm font-semibold text-right">Drift %</th>
              <th className="px-md py-sm font-semibold text-right">Nilai (Rp)</th>
            </tr>
          </thead>
          <tbody className="text-body-sm text-[14px] leading-[20px] font-data-mono divide-y divide-white/5 font-medium">
            <tr className="hover:bg-white/5 transition-colors bg-error-container/10">
              <td className="px-md py-sm flex items-center gap-sm">
                <span className="w-2 h-2 rounded-full bg-[#f7931a]"></span>
                <span className="font-bold text-on-surface">BTC</span>
              </td>
              <td className="px-md py-sm text-right">45.0%</td>
              <td className="px-md py-sm text-right text-on-surface-variant">37.0%</td>
              <td className="px-md py-sm text-right text-error font-bold flex items-center justify-end gap-xs">
                +8.0% <span className="material-symbols-outlined text-[16px]">warning</span>
              </td>
              <td className="px-md py-sm text-right">652,500,000</td>
            </tr>
            <tr className="hover:bg-white/5 transition-colors">
              <td className="px-md py-sm flex items-center gap-sm">
                <span className="w-2 h-2 rounded-full bg-[#00529b]"></span>
                <span className="font-bold text-on-surface">BBCA</span>
              </td>
              <td className="px-md py-sm text-right">25.0%</td>
              <td className="px-md py-sm text-right text-on-surface-variant">25.0%</td>
              <td className="px-md py-sm text-right text-on-surface-variant">0.0%</td>
              <td className="px-md py-sm text-right">362,500,000</td>
            </tr>
            <tr className="hover:bg-white/5 transition-colors">
              <td className="px-md py-sm flex items-center gap-sm">
                <span className="w-2 h-2 rounded-full bg-[#627eea]"></span>
                <span className="font-bold text-on-surface">ETH</span>
              </td>
              <td className="px-md py-sm text-right">20.0%</td>
              <td className="px-md py-sm text-right text-on-surface-variant">25.0%</td>
              <td className="px-md py-sm text-right text-primary flex items-center justify-end gap-xs">
                -5.0%
              </td>
              <td className="px-md py-sm text-right">290,000,000</td>
            </tr>
            <tr className="hover:bg-white/5 transition-colors">
              <td className="px-md py-sm flex items-center gap-sm">
                <span className="w-2 h-2 rounded-full bg-[#0060a9]"></span>
                <span className="font-bold text-on-surface">BBRI</span>
              </td>
              <td className="px-md py-sm text-right">10.0%</td>
              <td className="px-md py-sm text-right text-on-surface-variant">13.0%</td>
              <td className="px-md py-sm text-right text-primary flex items-center justify-end gap-xs">
                -3.0%
              </td>
              <td className="px-md py-sm text-right">145,000,000</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
