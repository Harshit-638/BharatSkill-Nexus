import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  Map, 
  Users, 
  Coins, 
  ArrowRight, 
  Code2
} from 'lucide-react';
import Badge from './ui/Badge';

export const Features: React.FC = () => {
  return (
    <section className="py-20 bg-[#E9EDF6]" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="brand" className="mb-3">
            Core Capabilities
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-black text-[#17213D] tracking-tight">
            Engineered for Student Builders
          </h2>
          <p className="mt-3 text-base text-[#53617B] leading-relaxed">
            Five verified pillars working together as a continuous career accelerator. Everything you do builds verifiable evidence.
          </p>
        </div>

        {/* Varied Feature Architecture: Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Feature 1 (Large - 7 cols): Real-World Opportunities */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#D6DDEC] p-6 sm:p-8 shadow-sm flex flex-col justify-between group hover:border-[#657BFA] transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#DDE2FF] text-[#657BFA] flex items-center justify-center">
                  <Briefcase className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#657BFA]">Opportunity Radar</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#17213D]">
                Real-World Opportunities, Transparently Matched
              </h3>
              <p className="mt-2 text-sm text-[#53617B] leading-relaxed">
                Discover hackathons, internships, open source bounties, and fellowships. Each opportunity displays explainable match scores broken down by your demonstrated skills.
              </p>

              {/* Opportunity Preview Snippets */}
              <div className="mt-6 space-y-2.5">
                <div className="p-3.5 rounded-xl bg-[#E9EDF6]/40 border border-[#D6DDEC] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#17213D] truncate">National Web Innovation Hackathon</span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#DDE2FF] text-[#657BFA]">93% Fit</span>
                    </div>
                    <div className="text-[11px] text-[#53617B] mt-0.5">₹2,50,000 Prize Pool • Remote</div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 shrink-0">Opportunity Ready</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#E9EDF6]/40 border border-[#D6DDEC] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#17213D] truncate">Full-Stack Engineering Internship</span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#F3E8FF] text-[#A18AF5]">87% Fit</span>
                    </div>
                    <div className="text-[11px] text-[#53617B] mt-0.5">₹35,000 / month • Bengaluru / Hybrid</div>
                  </div>
                  <span className="text-xs font-semibold text-[#FF986B] shrink-0">1 Gap Away</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#D6DDEC] flex items-center justify-between">
              <span className="text-xs text-[#53617B]">14 Curated Opportunities Seeded</span>
              <Link to="/opportunities" className="text-xs font-bold text-[#657BFA] flex items-center gap-1 hover:gap-1.5 transition-all">
                <span>Browse Opportunities</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Feature 2 (5 cols): Personalized Learning Roadmaps */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-[#D6DDEC] p-6 sm:p-8 shadow-sm flex flex-col justify-between group hover:border-[#A18AF5] transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] text-[#A18AF5] flex items-center justify-center">
                  <Map className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#A18AF5]">7-Day Trajectory</span>
              </div>

              <h3 className="text-xl font-bold text-[#17213D]">
                Personalized Learning Roadmaps
              </h3>
              <p className="mt-2 text-sm text-[#53617B] leading-relaxed">
                Step-by-step diagnostic growth phases that target your highest-leverage skill gaps so you reach 90%+ opportunity readiness.
              </p>

              {/* Progress Stepper Visual */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-xs">
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0">✓</div>
                  <div className="min-w-0">
                    <span className="font-semibold text-[#17213D]">Phase 1: React Architecture</span>
                    <p className="text-[10.5px] text-[#53617B]">Verified with Github project submission</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <div className="w-6 h-6 rounded-full bg-[#657BFA] text-white flex items-center justify-center text-[10px] font-bold shrink-0">2</div>
                  <div className="min-w-0">
                    <span className="font-semibold text-[#17213D]">Phase 2: RESTful API Integration</span>
                    <p className="text-[10.5px] text-[#53617B]">Current focus • Active Challenge</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs opacity-60">
                  <div className="w-6 h-6 rounded-full bg-[#D6DDEC] text-[#17213D] flex items-center justify-center text-[10px] font-bold shrink-0">3</div>
                  <div className="min-w-0">
                    <span className="font-semibold text-[#17213D]">Phase 3: Peer Code Review & Polish</span>
                    <p className="text-[10.5px] text-[#53617B]">Upcoming Milestone</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#D6DDEC] flex items-center justify-between">
              <span className="text-xs text-[#53617B]">Tailored to your target goal</span>
              <Link to="/roadmap" className="text-xs font-bold text-[#A18AF5] flex items-center gap-1 hover:gap-1.5 transition-all">
                <span>View Roadmap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Feature 3 (4 cols): Coding Challenges */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-[#D6DDEC] p-6 sm:p-7 shadow-sm flex flex-col justify-between group hover:border-[#FF986B] transition-all">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#FFF3ED] text-[#FF986B] flex items-center justify-center mb-4">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#17213D]">
                Interactive Coding Challenges
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#53617B] leading-relaxed">
                Solve practical frontend, backend, and algorithm challenges directly in the platform. Pass unit tests to earn non-monetary SkillCredits.
              </p>

              <div className="mt-5 p-3 rounded-xl bg-[#17213D] text-white text-xs font-mono border border-[#29385C]">
                <div className="text-[#FF986B] text-[10px] mb-1">// Challenge: Token Bucket Rate Limiter</div>
                <div className="text-[#D6DEEF] text-[11px]">export function isAllowed(ip: string): boolean &#123; ... &#125;</div>
                <div className="text-emerald-400 text-[10px] mt-1.5 flex items-center gap-1">
                  <span>✓ 4/4 Test Cases Passing (+25 SC)</span>
                </div>
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-[#D6DDEC]">
              <Link to="/challenges" className="text-xs font-bold text-[#FF986B] flex items-center gap-1 hover:gap-1.5 transition-all">
                <span>Try Challenges</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Feature 4 (4 cols): Peer Skill Exchange */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-[#D6DDEC] p-6 sm:p-7 shadow-sm flex flex-col justify-between group hover:border-[#657BFA] transition-all">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#DDE2FF] text-[#657BFA] flex items-center justify-center mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#17213D]">
                Peer Learning & Community
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#53617B] leading-relaxed">
                Connect with student specialists for 1-on-1 code reviews, interview prep, and project feedback. Share skills across universities.
              </p>

              <div className="mt-5 p-3 rounded-xl bg-[#E9EDF6]/40 border border-[#D6DDEC] text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#17213D]">Priya Sharma</span>
                  <span className="text-[10px] text-amber-600 font-bold">★ 5.0 (24 reviews)</span>
                </div>
                <p className="text-[11px] text-[#53617B] mt-1 truncate">
                  Autonomous Multi-Agent Systems & Python
                </p>
                <div className="text-[10px] text-[#657BFA] font-semibold mt-1">40 SC / 45-min session</div>
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-[#D6DDEC]">
              <Link to="/peers" className="text-xs font-bold text-[#657BFA] flex items-center gap-1 hover:gap-1.5 transition-all">
                <span>Find Peer Mentors</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Feature 5 (4 cols): SkillCredits Economy */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-[#D6DDEC] p-6 sm:p-7 shadow-sm flex flex-col justify-between group hover:border-[#A18AF5] transition-all">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] text-[#A18AF5] flex items-center justify-center mb-4">
                <Coins className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#17213D]">
                Non-Monetary SkillCredits
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#53617B] leading-relaxed">
                Earn verifiable educational reputation credits by solving challenges, contributing code, and helping peers. Zero real money involved.
              </p>

              <div className="mt-5 p-3 rounded-xl bg-[#FFF3ED] border border-[#FF986B]/30 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-[#FF986B] font-semibold uppercase">Reputation Balance</div>
                  <div className="text-lg font-black text-[#17213D]">145 Credits</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    +50 This Week
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-[#D6DDEC]">
              <Link to="/credits" className="text-xs font-bold text-[#A18AF5] flex items-center gap-1 hover:gap-1.5 transition-all">
                <span>View Credit Proofs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Features;
