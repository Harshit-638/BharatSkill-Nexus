import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';

export const MainLayout: React.FC = () => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const location = useLocation();

  // Certain pages like full onboarding or focused view might want pure layout
  const isOnboarding = location.pathname === '/onboarding';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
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
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>

        {/* Global minimal footer */}
        <footer className="py-4 px-6 border-t border-slate-200 bg-white text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">BharatSkill Nexus</span>
            <span>•</span>
            <span>India's Skill-to-Opportunity Engine</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Learn → Prove → Match → Grow</span>
            <span>Algorand TestNet Verified</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
