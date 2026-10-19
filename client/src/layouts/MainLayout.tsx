import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const MainLayout: React.FC = () => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const location = useLocation();

  // Landing page uses full-width editorial layout with top horizontal navbar
  const isLanding = location.pathname === '/landing';
  const isOnboarding = location.pathname === '/onboarding';

  if (isLanding) {
    return (
      <div className="min-h-screen bg-[#E9EDF6] text-[#17213D] flex flex-col selection:bg-[#657BFA]/20 selection:text-[#657BFA]">
        <Navbar />
        <main className="flex-1 w-full">
          <Outlet />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#E9EDF6] text-[#17213D] flex selection:bg-[#657BFA]/20 selection:text-[#657BFA]">
      {!isOnboarding && (
        <Sidebar
          isMobileOpen={isMobileNavOpen}
          onCloseMobile={() => setIsMobileNavOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0">
        {!isOnboarding && (
          <Header onOpenMobileNav={() => setIsMobileNavOpen(true)} />
        )}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fade-in-up">
          <Outlet />
        </main>

        {/* Global minimal app footer */}
        <footer className="py-4 px-6 border-t border-[#D6DDEC] bg-white/80 backdrop-blur-sm text-xs text-[#53617B] flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#17213D]">BharatSkill Nexus</span>
            <span>•</span>
            <span>India's Skill-to-Opportunity Engine</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-[#657BFA] font-medium">Learn → Prove → Match → Grow</span>
            <span>Verified Credentials</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
