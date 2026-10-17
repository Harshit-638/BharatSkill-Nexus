import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, ArrowRight } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import Button from '../ui/Button';

interface HeaderProps {
  onOpenMobileNav: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileNav }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, skillCredits, creditRewardToast } = useUser();

  const getPageTitle = (pathname: string) => {
    switch (pathname) {
      case '/':
      case '/dashboard':
        return { title: 'Home Dashboard', subtitle: 'Where am I & what should I do next?' };
      case '/skills':
        return { title: 'My Skills & Evidence', subtitle: 'Build skills. Add evidence. Strengthen your profile.' };
      case '/opportunities':
        return { title: 'Opportunities', subtitle: 'Find opportunities that match what you can demonstrate.' };
      case '/learn':
        return { title: 'Learning Paths', subtitle: 'Build the skills your opportunities demand.' };
      case '/challenges':
        return { title: 'Skill Challenges', subtitle: 'Prove what you can build with verified evidence.' };
      case '/peers':
      case '/skill-exchange':
        return { title: 'Find Peers', subtitle: 'Get help from someone who can help you close your skill gap.' };
      case '/credits':
      case '/payments':
        return { title: 'SkillCredits & Proofs', subtitle: 'Internal non-monetary contribution balance & verified logs.' };
      case '/profile':
        return { title: 'Student Profile', subtitle: 'Verified skill identity and career readiness.' };
      case '/roadmap':
      case '/analysis':
        return { title: 'Skill Gap & 7-Day Roadmap', subtitle: 'Targeted actions to reach 90%+ readiness.' };
      case '/onboarding':
        return { title: 'Skill Onboarding', subtitle: 'Map your skills and configure your goals.' };
      default:
        return { title: 'BharatSkill Nexus', subtitle: "India's Skill-to-Opportunity Engine" };
    }
  };

  const current = getPageTitle(location.pathname);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileNav}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-base sm:text-lg font-semibold text-slate-900 leading-tight">
            {current.title}
          </h1>
          <p className="hidden sm:block text-xs text-slate-500 mt-0.5">
            {current.subtitle}
          </p>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-3 relative">
        {/* Animated Credit Reward Toast (Section 15) */}
        {creditRewardToast && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-40 pointer-events-none animate-credit-float">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white shadow-md flex items-center gap-1">
              <span>+{creditRewardToast.amount} Credits</span>
            </span>
          </div>
        )}

        {/* Credits Pill */}
        <button
          onClick={() => navigate('/credits')}
          className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-700 transition-all hover:shadow-xs active:scale-95"
          title="SkillCredits Balance"
        >
          <span className="w-2 h-2 rounded-full bg-amber-500"></span>
          <span>{skillCredits} Credits</span>
        </button>

        {/* Quick action */}
        <Button
          variant="primary"
          size="sm"
          onClick={() => navigate('/opportunities')}
          className="hidden md:inline-flex active:scale-95 transition-transform"
          icon={<ArrowRight className="w-3.5 h-3.5" />}
          iconPosition="right"
        >
          Find Opportunities
        </Button>
      </div>
    </header>
  );
};

export default Header;
