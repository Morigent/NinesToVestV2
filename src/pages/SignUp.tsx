import { useNavigate } from 'react-router-dom';

export default function SignUp() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-animated-dark p-md relative overflow-hidden text-on-surface">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary-container/5 blur-[120px] pointer-events-none"></div>
      
      <main className="w-full max-w-[480px] relative z-10 my-xl">
        <div className="text-center mb-xl">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-surface-container-high border border-white/5 mb-md">
            <span className="material-symbols-outlined text-primary text-[24px]">account_balance</span>
          </div>
          <h1 className="font-display-md text-[36px] leading-[44px] tracking-[-0.02em] font-bold text-on-surface mb-sm">NineToVest</h1>
          <p className="font-body-md text-[16px] leading-[24px] text-on-surface-variant">The Quiet Expert in Wealth Management.</p>
        </div>
        
        <div className="glass-card rounded-xl p-lg md:p-xl backdrop-blur-xl">
          <h2 className="font-headline-sm text-[20px] leading-[28px] font-semibold text-on-surface mb-lg">Create your account</h2>
          
          <form className="space-y-md" onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
            {/* Full Name */}
            <div>
              <label className="block font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-xs" htmlFor="fullName">FULL NAME</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">person</span>
                </div>
                <input className="fintech-input w-full pl-xl pr-md py-sm rounded-lg font-body-md text-[16px] leading-[24px] focus:ring-0" id="fullName" name="fullName" placeholder="John Doe" required type="text"/>
              </div>
            </div>
            
            {/* Email */}
            <div>
              <label className="block font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-xs" htmlFor="email">EMAIL ADDRESS</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">mail</span>
                </div>
                <input className="fintech-input w-full pl-xl pr-md py-sm rounded-lg font-body-md text-[16px] leading-[24px] focus:ring-0" id="email" name="email" placeholder="john@example.com" required type="email"/>
              </div>
            </div>
            
            {/* Password */}
            <div>
              <label className="block font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-xs" htmlFor="password">PASSWORD</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">lock</span>
                </div>
                <input className="fintech-input w-full pl-xl pr-xl py-sm rounded-lg font-body-md text-[16px] leading-[24px] focus:ring-0" id="password" name="password" placeholder="••••••••" required type="password"/>
                <button className="absolute inset-y-0 right-0 pr-sm flex items-center text-on-surface-variant hover:text-on-surface transition-colors" type="button">
                  <span className="material-symbols-outlined text-[20px]">visibility</span>
                </button>
              </div>
              {/* Password strength indicator (mock) */}
              <div className="mt-2 flex gap-1 h-1">
                <div className="w-1/3 bg-primary rounded-full"></div>
                <div className="w-1/3 bg-surface-container-high rounded-full"></div>
                <div className="w-1/3 bg-surface-container-high rounded-full"></div>
              </div>
              <p className="mt-1 font-label-md text-[12px] leading-[16px] text-on-surface-variant lowercase tracking-normal">Weak password</p>
            </div>
            
            {/* Confirm Password */}
            <div>
              <label className="block font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-surface-variant mb-xs" htmlFor="confirmPassword">CONFIRM PASSWORD</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">lock_reset</span>
                </div>
                <input className="fintech-input w-full pl-xl pr-md py-sm rounded-lg font-body-md text-[16px] leading-[24px] focus:ring-0" id="confirmPassword" name="confirmPassword" placeholder="••••••••" required type="password"/>
              </div>
            </div>
            
            {/* Terms and Conditions */}
            <div className="flex items-start pt-sm pb-md">
              <div className="flex items-center h-5">
                <input className="fintech-checkbox" id="terms" name="terms" required type="checkbox"/>
              </div>
              <div className="ml-sm text-[14px]">
                <label className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant" htmlFor="terms">
                  I agree to the <a className="text-primary hover:text-primary-fixed underline decoration-primary/30 underline-offset-2 transition-colors" href="#">Terms and Conditions</a> and <a className="text-primary hover:text-primary-fixed underline decoration-primary/30 underline-offset-2 transition-colors" href="#">Privacy Policy</a>.
                </label>
              </div>
            </div>
            
            {/* Submit Button */}
            <button className="w-full flex justify-center py-sm px-md border border-transparent rounded-lg shadow-sm font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-on-primary bg-primary hover:bg-primary-fixed transition-colors active:scale-[0.98]" type="submit">
              Create Account
            </button>
          </form>
          
          {/* Sign In Link */}
          <div className="mt-lg text-center">
            <p className="font-body-sm text-[14px] leading-[20px] text-on-surface-variant">
              Already have an account? 
              <a className="font-label-md text-[12px] leading-[16px] tracking-[0.05em] font-semibold text-primary hover:text-primary-fixed transition-colors inline-flex items-center ml-xs" href="#/signin">
                Sign In <span className="material-symbols-outlined text-[16px] ml-[2px]">arrow_forward</span>
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
