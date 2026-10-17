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
  HelpCircle,
  Settings,
  Sparkles,
  ArrowUpRight,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { useUser } from '../../context/UserContext';
import Badge from '../ui/Badge';

interface SidebarProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onCloseMobile }) => {
  const { user, skillCredits, logout } = useUser();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Home', path: '/dashboard', icon: LayoutDashboard },
    { label: 'My Skills', path: '/skills', icon: Layers },
    { label: 'Opportunities', path: '/opportunities', icon: Briefcase },
    { label: 'Learn', path: '/learn', icon: BookOpen },
    { label: 'Challenges', path: '/challenges', icon: Trophy },
    { label: 'Find Peers', path: '/peers', icon: Users },
    { label: 'SkillCredits', path: '/credits', icon: Coins, badge: `${skillCredits}` },
    { label: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Branding */}
        <div>
          <div className="h-16 px-5 flex items-center justify-between border-b border-slate-100">
            <NavLink
              to="/dashboard"
              className="flex items-center gap-2.5 group"
              onClick={onCloseMobile}
            >
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-sm group-hover:bg-blue-700 transition-colors">
                BS
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm tracking-tight">
                  BharatSkill Nexus
                </div>
                <div className="text-[10px] text-slate-500 font-medium">
                  Learn. Prove. Match. Grow.
                </div>
              </div>
            </NavLink>
          </div>

          {/* Core Loop Indicator */}
          <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100">
            <div className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 mb-1">
              Skill Engine Loop
            </div>
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
              <span className="text-blue-600 font-semibold">Learn</span>
              <span>→</span>
              <span>Prove</span>
              <span>→</span>
              <span>Match</span>
              <span>→</span>
              <span>Grow</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`
                  }
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0 stroke-[2]" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-0.5 text-[10px] rounded-full bg-slate-100 text-slate-700 font-medium">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="p-3 border-t border-slate-100 space-y-2">
          {/* Quick Learning Roadmaps link */}
          <NavLink
            to="/roadmap"
            onClick={onCloseMobile}
            className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>7-Day Gap Roadmaps</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </NavLink>

          {/* User profile card */}
          {user ? (
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg bg-slate-50">
              <NavLink
                to="/profile"
                onClick={onCloseMobile}
                className="flex items-center gap-2.5 min-w-0 flex-1 hover:opacity-80 transition-opacity"
              >
                <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-semibold text-xs flex items-center justify-center shrink-0">
                  {user.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-slate-900 truncate">
                    {user.name}
                  </div>
                  <div className="text-[10px] text-slate-500 truncate">
                    {skillCredits} Credits
                  </div>
                </div>
              </NavLink>
              <button
                onClick={() => {
                  logout();
                  navigate('/onboarding');
                }}
                title="Switch Profile / Logout"
                className="text-slate-400 hover:text-rose-600 p-1.5 rounded-md hover:bg-slate-100 transition-colors shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <NavLink
              to="/onboarding"
              onClick={onCloseMobile}
              className="flex items-center justify-center w-full py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors"
            >
              Get Started
            </NavLink>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
