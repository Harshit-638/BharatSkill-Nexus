import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, Coins, User } from 'lucide-react';
import { useUser } from '../../context/UserContext';

interface HeaderProps {
  onOpenMobileNav: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileNav }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, skillCredits, creditRewardToast } = useUser();
  const [searchQuery, setSearchQuery] = useState('');

  const getPageTitle = (pathname: string) => {
    switch (pathname) {
      case '/':
      case '/dashboard':
        return { title: 'Home Dashboard', subtitle: 'Real-time readiness, actionable gaps, and top opportunities.' };
      case '/skills':
        return { title: 'Skills & Verified Evidence', subtitle: 'Build your skill graph and attach verified project proof.' };
      case '/vault':
      case '/certificates':
        return { title: 'Certificate Vault & Credentials', subtitle: 'Verified certificates, digital badges, and official course discovery.' };
      case '/opportunities':
        return { title: 'Discover Opportunities', subtitle: 'Hackathons, internships, bounties, and fellowships.' };
      case '/learn':
        return { title: 'Learning Paths', subtitle: 'Targeted curricula directly mapped to your target roles.' };
      case '/challenges':
        return { title: 'Coding Challenges', subtitle: 'Solve real engineering tasks and earn SkillCredits.' };
      case '/peers':
      case '/skill-exchange':
        return { title: 'Peer Skill Exchange', subtitle: 'Book 1-on-1 mentorship and accelerate your progress.' };
      case '/credits':
      case '/payments':
        return { title: 'SkillCredits & Proofs', subtitle: 'Non-monetary educational reputation balance and history.' };
      case '/profile':
        return { title: 'Student Identity', subtitle: 'Verified skill credentials and career profile.' };
      case '/roadmap':
      case '/analysis':
        return { title: '7-Day Growth Roadmap', subtitle: 'Step-by-step diagnostic plan to close priority skill gaps.' };
      case '/about':
        return { title: 'About BharatSkill Nexus', subtitle: 'Empowering India’s student builders through skill verification.' };
      default:
        return { title: 'BharatSkill Nexus', subtitle: "India's Skill-to-Opportunity Engine" };
    }
  };

  const current = getPageTitle(location.pathname);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/opportunities?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="h-16 bg-white border-b border-[#D6DDEC] px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30 transition-colors shadow-sm">
      {/* Left: Mobile trigger & Page Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileNav}
          className="p-2 rounded-xl text-[#53617B] hover:text-[#17213D] hover:bg-[#E9EDF6] lg:hidden transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <h1 className="text-sm sm:text-base font-bold text-[#17213D] leading-tight truncate">
            {current.title}
          </h1>
          <p className="hidden md:block text-xs text-[#53617B] truncate">
            {current.subtitle}
          </p>
        </div>
      </div>

      {/* Center: Search Bar on larger screens */}
      <div className="hidden lg:flex items-center flex-1 max-w-xs mx-4">
        <form onSubmit={handleSearchSubmit} className="relative w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#53617B]" />
          <input
            type="text"
            placeholder="Search opportunities, skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-[#E9EDF6] border border-[#D6DDEC] text-[#17213D] placeholder:text-[#53617B]/70 focus:outline-none focus:ring-2 focus:ring-[#657BFA]/30 focus:border-[#657BFA] focus:bg-white transition-all"
          />
        </form>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0 relative">
        {/* Animated Credit Reward Toast */}
        {creditRewardToast && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-40 pointer-events-none animate-credit-float">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#FF986B] text-[#17213D] shadow-md flex items-center gap-1">
              <span>+{creditRewardToast.amount} Credits</span>
            </span>
          </div>
        )}

        {/* SkillCredits pill button */}
        <button
          onClick={() => navigate('/credits')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF3ED] border border-[#FF986B]/30 hover:border-[#FF986B]/60 text-[#17213D] text-xs font-semibold transition-all shadow-sm group"
          title="Your SkillCredits balance"
        >
          <Coins className="w-3.5 h-3.5 text-[#FF986B] group-hover:scale-110 transition-transform" />
          <span>{skillCredits}</span>
          <span className="hidden sm:inline font-normal text-[#53617B] text-[10px]">SC</span>
        </button>

        {/* User Avatar shortcut */}
        <button
          onClick={() => navigate('/profile')}
          className="p-1 rounded-xl hover:ring-2 hover:ring-[#657BFA]/40 transition-all flex items-center gap-2"
          title="View profile"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#657BFA] to-[#A18AF5] text-white font-bold text-xs flex items-center justify-center shadow-sm">
            {user?.name ? user.name.slice(0, 2).toUpperCase() : <User className="w-4 h-4" />}
          </div>
        </button>
      </div>
    </header>
  );
};

export default Header;
