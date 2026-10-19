import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  Briefcase,
  BookOpen,
  Trophy,
  Users,
  Coins,
  User,
  Compass,
  Info,
  LogOut,
  ChevronRight,
  Sparkles,
  Award
} from 'lucide-react';
import { useUser } from '../../context/UserContext';

interface SidebarProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onCloseMobile }) => {
  const { user, skillCredits, logout } = useUser();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'My Skills', path: '/skills', icon: Layers },
    { label: 'Certificate Vault', path: '/vault', icon: Award },
    { label: 'Opportunities', path: '/opportunities', icon: Briefcase },
    { label: 'Learning Paths', path: '/learn', icon: BookOpen },
    { label: 'Challenges', path: '/challenges', icon: Trophy },
    { label: 'Find Peers', path: '/peers', icon: Users },
    { label: 'SkillCredits', path: '/credits', icon: Coins, badge: `${skillCredits}` },
    { label: 'Profile', path: '/profile', icon: User },
  ];

  const secondaryNavItems = [
    { label: 'Explore Landing', path: '/landing', icon: Compass },
    { label: 'About Platform', path: '/about', icon: Info },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-[#17213D]/70 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#17213D] border-r border-[#29385C] flex flex-col justify-between transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Branding */}
        <div>
          <div className="h-16 px-5 flex items-center justify-between border-b border-[#29385C]/80">
            <NavLink
              to="/dashboard"
              className="flex items-center gap-2.5 group"
              onClick={onCloseMobile}
            >
              <div className="w-9 h-9 rounded-xl bg-[#657BFA] text-white flex items-center justify-center font-bold text-sm shadow-glow-blue">
                BS
              </div>
              <div>
                <div className="font-extrabold text-white text-sm tracking-tight flex items-center gap-1.5">
                  <span>BharatSkill</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#657BFA]/25 text-[#DDE2FF] border border-[#657BFA]/40">Nexus</span>
                </div>
                <div className="text-[10.5px] text-[#D6DEEF] font-medium">
                  Skill-to-Opportunity Engine
                </div>
              </div>
            </NavLink>
          </div>

          {/* Core Loop Indicator */}
          <div className="px-4 py-2.5 bg-[#1F2B4D] border-b border-[#29385C]">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-wider font-bold text-[#D6DEEF] mb-1">
              <span>Continuous Growth</span>
              <Sparkles className="w-3 h-3 text-[#FF986B]" />
            </div>
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#D6DEEF]">
              <span className="text-[#657BFA]">Learn</span>
              <span className="text-[#D6DEEF]/60">→</span>
              <span className="text-[#A18AF5]">Prove</span>
              <span className="text-[#D6DEEF]/60">→</span>
              <span className="text-[#FF986B]">Match</span>
              <span className="text-[#D6DEEF]/60">→</span>
              <span className="text-emerald-400">Grow</span>
            </div>
          </div>

          {/* Primary Navigation Links */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                      isActive
                        ? 'bg-[#657BFA] text-white shadow-glow-blue'
                        : 'text-[#D6DEEF] hover:text-white hover:bg-[#1F2B4D]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 transition-colors ${
                          isActive 
                            ? 'text-white' 
                            : 'text-[#D6DEEF] group-hover:text-[#657BFA]'
                        }`} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-[#FF986B]/20 text-[#FF986B] border border-[#FF986B]/30'
                        }`}>
                          {item.badge} SC
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}

            <div className="pt-4 pb-1 px-3">
              <div className="text-[10px] uppercase tracking-wider font-bold text-[#D6DEEF]/70">
                Platform
              </div>
            </div>

            {secondaryNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                      isActive
                        ? 'bg-[#1F2B4D] text-white font-semibold'
                        : 'text-[#D6DEEF] hover:text-white hover:bg-[#1F2B4D]'
                    }`
                  }
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-3.5 h-3.5 text-[#D6DEEF] group-hover:text-[#657BFA]" />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="w-3 h-3 text-[#D6DEEF]/50" />
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom User Control (Theme toggle removed) */}
        <div className="p-3 border-t border-[#29385C]">
          {user ? (
            <div className="p-2.5 rounded-xl bg-[#1F2B4D] border border-[#29385C] flex items-center justify-between gap-2 shadow-xs">
              <div 
                onClick={() => { navigate('/profile'); onCloseMobile?.(); }}
                className="flex items-center gap-2.5 min-w-0 cursor-pointer hover:opacity-90 transition-opacity"
              >
                <div className="w-8 h-8 rounded-lg bg-[#A18AF5]/20 border border-[#A18AF5]/40 text-[#A18AF5] font-bold text-xs flex items-center justify-center shrink-0">
                  {user.name ? user.name.slice(0, 2).toUpperCase() : 'BS'}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">
                    {user.name}
                  </div>
                  <div className="text-[10px] text-[#D6DEEF] truncate">
                    {user.careerGoal || 'Student Builder'}
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  logout();
                  navigate('/onboarding');
                }}
                className="p-1.5 rounded-lg text-[#D6DEEF] hover:text-[#FF986B] hover:bg-[#29385C] transition-colors shrink-0 cursor-pointer"
                title="Switch Profile / Reset"
                aria-label="Logout or reset"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => { navigate('/onboarding'); onCloseMobile?.(); }}
              className="w-full py-2 px-3 rounded-xl bg-[#657BFA] text-white text-xs font-semibold hover:bg-[#5268EB] transition-colors shadow-glow-blue cursor-pointer"
            >
              Get Started / Setup
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
