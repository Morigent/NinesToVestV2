import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';
import Dashboard from './components/Dashboard';
import Portfolio from './pages/Portfolio';
import DcaScheduler from './pages/DcaScheduler';
import DailyBriefing from './pages/DailyBriefing';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Settings from './pages/Settings';
import Landing from './pages/Landing';

function AppLayout() {
  return (
    <div className="bg-background text-on-surface font-sans antialiased overflow-x-hidden min-h-screen flex flex-col md:flex-row selection:bg-primary/30 selection:text-primary-fixed">
      <Header />
      <Sidebar />
      <main className="flex-1 w-full md:ml-sidebar-width pt-[80px] md:pt-0 pb-[80px] md:pb-xl px-md sm:px-lg lg:px-xl mx-auto max-w-container-max relative overflow-y-auto overflow-x-hidden">
        {/* Animated Background Texture (used in Dashboard) */}
        <div 
          className="fixed inset-0 w-full h-full pointer-events-none opacity-20 -z-10 mix-blend-screen" 
          style={{ backgroundImage: "radial-gradient(circle at 50% 0%, #10b981 0%, transparent 50%)" }}
        ></div>
        
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/dca" element={<DcaScheduler />} />
          <Route path="/briefing" element={<DailyBriefing />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/*" element={<AppLayout />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
