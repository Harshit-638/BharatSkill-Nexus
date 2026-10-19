import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import MainLayout from './layouts/MainLayout';
import DashboardPage from './pages/DashboardPage';
import SkillsPage from './pages/SkillsPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import RoadmapPage from './pages/RoadmapPage';
import LearnPage from './pages/LearnPage';
import ChallengesPage from './pages/ChallengesPage';
import FindPeersPage from './pages/FindPeersPage';
import SkillCreditsPage from './pages/SkillCreditsPage';
import PaymentsFuturePage from './pages/PaymentsFuturePage';
import ProfilePage from './pages/ProfilePage';
import OnboardingPage from './pages/OnboardingPage';
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import StatusPage from './pages/StatusPage';
import CertificateVaultPage from './pages/CertificateVaultPage';

export const App: React.FC = () => {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            {/* Primary Product Surface is the Home Dashboard */}
            <Route index element={<DashboardPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="skills" element={<SkillsPage />} />
            <Route path="opportunities" element={<OpportunitiesPage />} />
            <Route path="roadmap" element={<RoadmapPage />} />
            <Route path="learn" element={<LearnPage />} />
            <Route path="challenges" element={<ChallengesPage />} />
            <Route path="peers" element={<FindPeersPage />} />
            <Route path="credits" element={<SkillCreditsPage />} />
            <Route path="vault" element={<CertificateVaultPage />} />
            <Route path="certificates" element={<CertificateVaultPage />} />
            <Route path="profile" element={<ProfilePage />} />

            {/* Backwards-compatible aliases & Future Enhancement Pages */}
            <Route path="analysis" element={<RoadmapPage />} />
            <Route path="skill-exchange" element={<FindPeersPage />} />
            <Route path="payments" element={<PaymentsFuturePage />} />
            <Route path="agent-services" element={<PaymentsFuturePage />} />
            <Route path="landing" element={<LandingPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="status" element={<StatusPage />} />
          </Route>

          {/* Standalone Onboarding route */}
          <Route path="onboarding" element={<OnboardingPage />} />

          {/* Fallback to Dashboard */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
};

export default App;
