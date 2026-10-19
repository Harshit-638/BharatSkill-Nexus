import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Menu, 
  X, 
  ArrowRight,
  User,
  LayoutDashboard
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import LoginModal from './LoginModal';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const { user } = useUser();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/landing' },
    { name: 'Opportunities', path: '/opportunities' },
    { name: 'Learning', path: '/learn' },
    { name: 'Challenges', path: '/challenges' },
    { name: 'Community', path: '/peers' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-[#D6DDEC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Brand Logo */}
            <Link to="/landing" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#657BFA] to-[#A18AF5] text-white flex items-center justify-center font-bold text-sm shadow-sm group-hover:scale-105 transition-all">
                BS
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-sm sm:text-base tracking-tight text-[#17213D] flex items-center gap-1.5">
                  <span>BharatSkill</span>
                  <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded-md bg-[#DDE2FF] text-[#657BFA]">Nexus</span>
                </span>
                <span className="text-[10px] text-[#53617B] font-medium hidden sm:inline">
                  India's Skill-to-Opportunity Engine
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-[#DDE2FF] text-[#657BFA] font-semibold'
                        : 'text-[#53617B] hover:text-[#17213D] hover:bg-[#E9EDF6]'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              {user ? (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#657BFA] hover:bg-[#5268E8] text-white text-xs font-semibold shadow-sm transition-all"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Go to Dashboard</span>
                </Link>
              ) : (
                <button
                  onClick={() => setLoginModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#17213D] hover:bg-[#202C4E] text-white text-xs font-semibold transition-all shadow-xs cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 text-[#FF986B]" />
                  <span>Sign In</span>
                </button>
              )}

              {/* Mobile menu hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 rounded-xl text-[#53617B] hover:text-[#17213D] hover:bg-[#E9EDF6] md:hidden cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#D6DDEC] bg-white px-4 pt-3 pb-5 space-y-2 animate-fade-in-up">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-[#53617B] hover:text-[#17213D] hover:bg-[#E9EDF6]"
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-2 border-t border-[#D6DDEC]">
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-[#657BFA] text-white text-xs font-semibold shadow-xs"
              >
                <span>Enter Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Login Modal */}
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
      />
    </>
  );
};

export default Navbar;
