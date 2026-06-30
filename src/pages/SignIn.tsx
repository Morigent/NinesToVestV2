export default function SignIn() {
  return (
    <div className="flex items-center justify-center p-md md:p-lg antialiased text-on-surface min-h-screen relative overflow-hidden bg-background">
      <div className="glass-panel w-full max-w-[440px] rounded-xl p-xl flex flex-col gap-lg relative z-10">
        {/* Header */}
        <div className="text-center mb-sm">
          <h1 className="font-display-md text-[36px] leading-[44px] tracking-[-0.02em] font-bold text-primary mb-xs">NineToVest</h1>
          <p className="font-body-md text-[16px] leading-[24px] text-on-surface-variant">The Quiet Expert</p>
        </div>

        {/* Form */}
        <form className="flex flex-col gap-md" onSubmit={(e) => { e.preventDefault(); window.location.hash = '#/dashboard'; }}>
          <div className="flex flex-col gap-sm">
            <label className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant" htmlFor="email">Email Address</label>
            <div className="input-inset flex items-center px-md py-sm rounded-lg transition-all duration-200">
              <span className="material-symbols-outlined text-on-surface-variant mr-sm" style={{ fontVariationSettings: "'FILL' 0" }}>mail</span>
              <input className="bg-transparent border-none w-full text-on-surface font-body-md text-[16px] leading-[24px] focus:ring-0 p-0 placeholder:text-surface-bright outline-none" id="email" placeholder="investor@example.com" type="email" required />
            </div>
          </div>
          <div className="flex flex-col gap-sm">
            <div className="flex justify-between items-center">
              <label className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant" htmlFor="password">Password</label>
              <a className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-secondary hover:text-secondary-fixed transition-colors" href="#">Forgot Password?</a>
            </div>
            <div className="input-inset flex items-center px-md py-sm rounded-lg transition-all duration-200">
              <span className="material-symbols-outlined text-on-surface-variant mr-sm" style={{ fontVariationSettings: "'FILL' 0" }}>lock</span>
              <input className="bg-transparent border-none w-full text-on-surface font-body-md text-[16px] leading-[24px] focus:ring-0 p-0 placeholder:text-surface-bright outline-none" id="password" placeholder="••••••••" type="password" required />
            </div>
          </div>
          <button className="bg-primary hover:bg-primary-fixed text-on-primary font-headline-sm text-[20px] leading-[28px] font-semibold py-sm px-lg rounded-lg w-full transition-colors mt-sm flex items-center justify-center gap-sm" type="submit">
            Sign In
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-md my-xs">
          <div className="h-px bg-white/5 flex-1"></div>
          <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant">OR CONTINUE WITH</span>
          <div className="h-px bg-white/5 flex-1"></div>
        </div>

        {/* Social Logins */}
        <div className="flex flex-col sm:flex-row gap-md">
          <button className="glass-button flex-1 py-sm px-md rounded-lg flex items-center justify-center gap-sm hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-on-surface">data_exploration</span>
            <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface">Google</span>
          </button>
          <button className="glass-button flex-1 py-sm px-md rounded-lg flex items-center justify-center gap-sm hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-on-surface">devices</span>
            <span className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface">Apple</span>
          </button>
        </div>

        <div className="text-center mt-sm">
          <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">
            Don't have an account? <a className="text-primary hover:text-primary-fixed transition-colors" href="#/signup">Apply for Access</a>
          </p>
        </div>
      </div>

      {/* Atmospheric background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary-container/20 blur-[150px]"></div>
      </div>
    </div>
  );
}
