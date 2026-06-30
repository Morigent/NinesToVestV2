import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-surface font-body-md antialiased min-h-screen flex flex-col relative overflow-hidden">
      {/* TopAppBar */}
      <header className="bg-surface/80 text-primary font-label-md text-[12px] leading-[16px] tracking-[0.05em] fixed top-0 left-0 w-full border-b border-white/5 backdrop-blur-md flex justify-between items-center px-md md:px-xl h-16 z-40">
        <div className="font-headline-sm text-[20px] leading-[28px] font-bold text-primary">NineToVest</div>
        <div className="hidden md:flex gap-lg">
          <a className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer pb-1" onClick={() => navigate('/dashboard')}>Overview</a>
          <a className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer pb-1" onClick={() => navigate('/dashboard')}>Market</a>
          <a className="text-primary font-bold border-b-2 border-primary pb-1 cursor-pointer">About</a>
        </div>
        <div className="flex items-center gap-md">
          <button 
            className="text-on-surface-variant hover:text-on-surface transition-colors px-md py-sm font-label-md font-semibold"
            onClick={() => navigate('/signin')}
          >
            Login
          </button>
          <button 
            className="bg-primary text-on-primary-fixed font-label-md font-semibold px-md py-sm rounded-lg hover:bg-primary/90 transition-colors"
            onClick={() => navigate('/signup')}
          >
            Sign Up
          </button>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1 pt-24 pb-xl px-md md:px-xl max-w-container-max mx-auto relative z-10 w-full">
        {/* Hero Section */}
        <section className="mb-xxl text-center max-w-3xl mx-auto mt-lg">
          <h2 className="font-display-lg text-[48px] leading-[56px] tracking-[-0.02em] font-bold text-on-surface mb-md text-glow-primary">The Quiet Expert</h2>
          <p className="font-body-lg text-[18px] leading-[28px] text-on-surface-variant leading-relaxed">
            NineToVest is a zero-employee, AI-driven wealth management protocol designed for precision and absolute control. We execute sophisticated automated allocation strategies silently in the background, surfacing only the intelligence you need.
          </p>
        </section>

        {/* Bento Grid Structure */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
          {/* Principles Card (Col 8) */}
          <div className="glass-panel rounded-xl p-lg md:col-span-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-sm mb-md">
                <span className="material-symbols-outlined text-primary">architecture</span>
                <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-surface">Core Architecture</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md mt-lg">
                <div className="bg-surface-container-low rounded-lg p-md border border-white/5">
                  <h4 className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-primary mb-xs">Zero-Employee Model</h4>
                  <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">Operations are driven entirely by autonomous agents and LLMs, eliminating human latency and operational bloat.</p>
                </div>
                <div className="bg-surface-container-low rounded-lg p-md border border-white/5">
                  <h4 className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-primary mb-xs">API-Driven Scaling</h4>
                  <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">Infrastructure scales elastically via robust API integrations, ensuring consistent execution during market volatility.</p>
                </div>
                <div className="bg-surface-container-low rounded-lg p-md border border-white/5 md:col-span-2">
                  <h4 className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-primary mb-xs">User-Centric Determinism</h4>
                  <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">AI suggests and guards, but deterministic execution rules enforce your defined parameters. Final authority always resides with the user.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Business Model Card (Col 4) */}
          <div className="glass-panel rounded-xl p-lg md:col-span-4 flex flex-col relative overflow-hidden">
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex items-center gap-sm mb-md">
                <span className="material-symbols-outlined text-primary">model_training</span>
                <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-surface">Sustainability</h3>
              </div>
              <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant mb-auto">
                Our subscription model is engineered for long-term viability. By utilizing a shared-resource pooling system for LLM inference and API calls across the user base, we maintain strict profitability margins even at micro-allocation scales.
              </p>
              <div className="mt-lg pt-md border-t border-white/10">
                <div className="flex justify-between items-center mb-xs">
                  <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant">System Efficiency</span>
                  <span className="font-data-mono text-[16px] leading-[24px] font-medium text-primary">99.9%</span>
                </div>
                <div className="w-full bg-surface-container-high rounded-full h-1">
                  <div className="bg-primary h-1 rounded-full w-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* The Journey Timeline (Col 12) */}
          <div className="glass-panel rounded-xl p-lg md:col-span-12">
            <div className="flex items-center gap-sm mb-xl">
              <span className="material-symbols-outlined text-primary">route</span>
              <h3 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-surface">The NineToVest Journey</h3>
            </div>
            <div className="relative">
              {/* Horizontal Line for Desktop */}
              <div className="hidden md:block absolute top-[20px] left-0 w-full h-[1px] bg-white/10"></div>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-md relative z-10">
                {/* Step 1 */}
                <div className="flex flex-col items-center text-center p-sm bg-surface-container-low md:bg-transparent rounded-lg border border-white/5 md:border-none">
                  <div className="w-10 h-10 rounded-full bg-surface-container-highest border-2 border-primary flex items-center justify-center mb-md z-10 text-primary shrink-0">
                    <span className="material-symbols-outlined text-sm">login</span>
                  </div>
                  <h4 className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface mb-xs">1. Onboarding</h4>
                  <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant text-[10px]">Define risk parameters &amp; initial allocation.</p>
                </div>
                {/* Step 2 */}
                <div className="flex flex-col items-center text-center p-sm bg-surface-container-low md:bg-transparent rounded-lg border border-white/5 md:border-none">
                  <div className="w-10 h-10 rounded-full bg-surface-container-highest border-2 border-primary/50 flex items-center justify-center mb-md z-10 text-primary/80 shrink-0">
                    <span className="material-symbols-outlined text-sm">psychology</span>
                  </div>
                  <h4 className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface mb-xs">2. AI Strategy</h4>
                  <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant text-[10px]">LLM synthesizes market data for custom strategy.</p>
                </div>
                {/* Step 3 */}
                <div className="flex flex-col items-center text-center p-sm bg-surface-container-low md:bg-transparent rounded-lg border border-white/5 md:border-none">
                  <div className="w-10 h-10 rounded-full bg-surface-container-highest border-2 border-primary/30 flex items-center justify-center mb-md z-10 text-primary/60 shrink-0">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                  </div>
                  <h4 className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface mb-xs">3. Execution</h4>
                  <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant text-[10px]">Scheduled automated trades via secure APIs.</p>
                </div>
                {/* Step 4 */}
                <div className="flex flex-col items-center text-center p-sm bg-surface-container-low md:bg-transparent rounded-lg border border-white/5 md:border-none">
                  <div className="w-10 h-10 rounded-full bg-surface-container-highest border-2 border-primary/20 flex items-center justify-center mb-md z-10 text-primary/50 shrink-0">
                    <span className="material-symbols-outlined text-sm">monitoring</span>
                  </div>
                  <h4 className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface mb-xs">4. Drift Monitor</h4>
                  <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant text-[10px]">Continuous analysis against target allocation.</p>
                </div>
                {/* Step 5 */}
                <div className="flex flex-col items-center text-center p-sm bg-surface-container-low md:bg-transparent rounded-lg border border-white/5 md:border-none">
                  <div className="w-10 h-10 rounded-full bg-surface-container-highest border-2 border-primary/10 flex items-center justify-center mb-md z-10 text-primary/40 shrink-0">
                    <span className="material-symbols-outlined text-sm">summarize</span>
                  </div>
                  <h4 className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface mb-xs">5. Intelligence</h4>
                  <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant text-[10px]">Automated daily briefings and performance reports.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Legal & Transparency (Col 12) */}
          <div className="md:col-span-12 flex justify-center mt-lg">
            <div className="max-w-2xl text-center">
              <div className="inline-flex items-center gap-xs px-sm py-xs bg-error-container/10 border border-error-container/20 rounded-full mb-sm">
                <span className="material-symbols-outlined text-error text-[12px]">gavel</span>
                <span className="font-label-md text-[10px] uppercase font-semibold text-error">Compliance &amp; Safety</span>
              </div>
              <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant/70">
                NineToVest operates as a technological conduit, not a custodian. All predictive models and automated actions operate strictly within user-defined constraints. We ensure complete transparency of AI rationale, but ultimate financial authority and fiduciary responsibility remain irrevocably with the user.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
