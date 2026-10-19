import React from 'react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, Activity } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#D6DDEC] bg-white pt-14 pb-10 text-[#53617B] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#D6DDEC]">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <Link to="/landing" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#657BFA] to-[#A18AF5] flex items-center justify-center font-bold text-white text-xs shadow-xs">
                BS
              </div>
              <span className="font-extrabold text-sm tracking-tight text-[#17213D]">
                BHARATSKILL NEXUS
              </span>
            </Link>
            
            <p className="text-xs font-semibold text-[#17213D]">
              "Your Skills. A Bigger Tomorrow."
            </p>

            <p className="text-xs max-w-sm leading-relaxed text-[#53617B]">
              An Agentic Skill-to-Opportunity Ecosystem connecting student skills, peer learning, diagnostic gap roadmaps, and verified credentials across India.
            </p>

            <div className="pt-1">
              <a
                href="https://github.com/ABESAbhishek/BharatSkill-Nexus"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#E9EDF6] border border-[#D6DDEC] hover:border-[#657BFA] text-[#17213D] text-xs transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>ABESAbhishek/BharatSkill-Nexus</span>
                <ExternalLink className="w-3 h-3 text-[#53617B]/60" />
              </a>
            </div>
          </div>

          {/* Platform Columns */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#17213D]">
              Core Pillars
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/opportunities" className="hover:text-[#657BFA] transition-colors">
                  Opportunities Radar
                </Link>
              </li>
              <li>
                <Link to="/learn" className="hover:text-[#657BFA] transition-colors">
                  Learning Paths
                </Link>
              </li>
              <li>
                <Link to="/challenges" className="hover:text-[#657BFA] transition-colors">
                  Coding Challenges
                </Link>
              </li>
              <li>
                <Link to="/peers" className="hover:text-[#657BFA] transition-colors">
                  Peer Skill Exchange
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#17213D]">
              Intelligence
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/roadmap" className="hover:text-[#A18AF5] transition-colors">
                  7-Day AI Roadmap
                </Link>
              </li>
              <li>
                <Link to="/skills" className="hover:text-[#A18AF5] transition-colors">
                  Skills & Evidence
                </Link>
              </li>
              <li>
                <Link to="/credits" className="hover:text-[#A18AF5] transition-colors">
                  SkillCredits Ledger
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-[#A18AF5] transition-colors">
                  Student Identity
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#17213D]">
              Ecosystem
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/about" className="hover:text-[#FF986B] transition-colors">
                  About Platform
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#FF986B] transition-colors">
                  Home Dashboard
                </Link>
              </li>
              <li>
                <Link to="/onboarding" className="hover:text-[#FF986B] transition-colors">
                  Skill Onboarding
                </Link>
              </li>
              <li>
                <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
                  <Activity className="w-3.5 h-3.5" />
                  <span>Systems Operational</span>
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#53617B]">
          <p>© {new Date().getFullYear()} BharatSkill Nexus. Open innovation for student developers.</p>
          <div className="flex items-center gap-4">
            <span>Learn. Prove. Match. Grow.</span>
            <span>•</span>
            <span>Zero Real-Money Transactions</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
