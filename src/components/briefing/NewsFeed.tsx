export default function NewsFeed() {
  return (
    <>
      <h2 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-background flex items-center gap-sm mt-md mb-md">
        <span className="material-symbols-outlined text-on-surface-variant">feed</span> Top Stories
      </h2>
      <div className="space-y-md">
        {/* News Card 1 */}
        <div className="glass-card rounded-xl overflow-hidden flex flex-col sm:flex-row group cursor-pointer hover:bg-surface-variant/50 transition-colors">
          <div className="sm:w-1/3 h-48 sm:h-auto relative bg-surface-container-lowest">
            <div 
              className="bg-cover bg-center w-full h-full absolute inset-0" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC2I5auxYd7bBKNNrahKA50V6g7-0KrSxK-unNmMOXr3z3s32DRjGq8kV7Zpasxle9KD_HFdHemEGor95jHbieDyk0R3S1d3ijEbdDSNkv1yaZNNzfsIPR1tAkIiEk4kaSbSvGRfEhlDNDu2N3p-PHvOsCeVt2bkdb0iJTycOYreE4ioUUq3_4RvB7n6HhNpHjPiEnOoVuo0wHqhr_1Fh4saw1D6y7tyhcWtsLVqCM1tIk79W2n-u54bwOJBzMOuvQ4BdgauHaZmuQ')" }}
            ></div>
          </div>
          <div className="p-md sm:w-2/3 flex flex-col justify-center">
            <div className="flex items-center gap-sm mb-sm">
              <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant bg-surface-container-high px-sm py-unit rounded-md">Macro</span>
              <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant">• 2h ago</span>
            </div>
            <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-background mb-sm group-hover:text-primary transition-colors">Global Central Banks Signal Coordinated Easing Stance</h3>
            <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant line-clamp-2">In an unprecedented move, major central banks hinted at synchronized rate cuts in Q4, aiming to stimulate slowing industrial growth while managing inflation expectations.</p>
          </div>
        </div>

        {/* News Card 2 */}
        <div className="glass-card rounded-xl overflow-hidden flex flex-col sm:flex-row group cursor-pointer hover:bg-surface-variant/50 transition-colors">
          <div className="sm:w-1/3 h-48 sm:h-auto relative bg-surface-container-lowest">
            <div 
              className="bg-cover bg-center w-full h-full absolute inset-0" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAFP0j453fz0KsYsx8Qe6TgDNpY0wocfrlPeX15PaPCcGETNnaKBoNWx6tUwcQn6LmjAF2bY_yKEZI54OS0Mo0AaOXUmd_V1t8Z_iQ1cTw6xUObsX9a-dIIFWlCuzhJkEy-Lt-6D1ekeM0ikD9LtEduBNVfpzC2DSwnhbkfnbwK0AkE4DResBYWDkPERKQ88ecmP-0E7U7ur5Pl90g9atUNFkyVW8MQKGE-U26ZkPNFm8wYIa6jSdp48vfZZMWQF61SAb810tvNOto')" }}
            ></div>
          </div>
          <div className="p-md sm:w-2/3 flex flex-col justify-center">
            <div className="flex items-center gap-sm mb-sm">
              <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-secondary bg-secondary/10 px-sm py-unit rounded-md">Crypto</span>
              <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant">• 4h ago</span>
            </div>
            <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-background mb-sm group-hover:text-primary transition-colors">Institutional ETF Inflows Break Weekly Records</h3>
            <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant line-clamp-2">Spot BTC ETFs recorded their highest weekly inflow since inception, driven by traditional finance wealth managers allocating client funds to digital assets.</p>
          </div>
        </div>
      </div>
    </>
  );
}
