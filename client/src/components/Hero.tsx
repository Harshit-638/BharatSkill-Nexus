import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Zap, 
  CheckCircle2, 
  Briefcase, 
  Trophy, 
  ShieldCheck, 
  ChevronRight
} from 'lucide-react';
import Button from './ui/Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24 bg-[#E9EDF6]">
      {/* Subtle atmospheric gradient accents */}
      <div className="absolute top-0 right-1/4 w-[450px] h-[350px] bg-[#657BFA]/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-10 w-[350px] h-[300px] bg-[#A18AF5]/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content: Editorial Light Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D6DDEC] shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#FF986B] animate-pulse" />
              <span className="text-xs font-semibold text-[#17213D] tracking-wide">
                BharatSkill Nexus • AI-Powered Education & Career Platform
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#17213D] leading-[1.12]">
              Your Skills.{' '}
              <span className="bg-gradient-to-r from-[#657BFA] via-[#A18AF5] to-[#FF986B] bg-clip-text text-transparent">
                A Bigger Tomorrow.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#53617B] font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Build real skills, discover verified opportunities, connect with student mentors, and shape your career with autonomous AI guidance — all in one unified ecosystem.
            </p>

            {/* Action CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <Link to="/dashboard" className="w-full sm:w-auto">
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="w-full sm:w-auto font-bold px-7 py-3 text-sm shadow-sm"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="right"
                >
                  Start Your Journey
                </Button>
              </Link>

              <Link to="/opportunities" className="w-full sm:w-auto">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full sm:w-auto px-6 py-3 text-sm font-semibold"
                  icon={<Briefcase className="w-4 h-4 text-[#657BFA]" />}
                >
                  Explore Opportunities
                </Button>
              </Link>
            </div>

            {/* Platform Credibility Highlights */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2.5 gap-x-6 text-xs text-[#53617B]">
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Verified Project Evidence</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#657BFA]" />
                <span>Zero Cost for Students</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#FF986B]" />
                <span>Non-Monetary SkillCredits</span>
              </div>
            </div>

          </div>

          {/* Right Hero Panel: Midnight-Navy Growth Showcase Panel */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Feature Panel Surface: Selective Deep Navy */}
              <div className="rounded-2xl bg-[#17213D] text-white p-6 sm:p-7 border border-[#29385C] shadow-xl relative overflow-hidden group">
                
                {/* Decorative background glow */}
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#657BFA]/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-[#A18AF5]/20 rounded-full blur-3xl pointer-events-none" />

                {/* Panel Header */}
                <div className="flex items-center justify-between pb-5 border-b border-[#29385C]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#657BFA] to-[#A18AF5] flex items-center justify-center font-bold text-white shadow-sm">
                      AP
                    </div>
                    <div>
                      <div className="text-sm font-semibold flex items-center gap-1.5 text-white">
                        <span>Aarav Patel</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      </div>
                      <div className="text-xs text-[#D6DEEF]">3rd Year B.Tech • Bengaluru</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FF986B]/20 text-[#FF986B] border border-[#FF986B]/30">
                      <Zap className="w-3 h-3 fill-[#FF986B]" />
                      <span>93% Match</span>
                    </span>
                    <div className="text-[10px] text-[#D6DEEF] mt-0.5">National Hackathon</div>
                  </div>
                </div>

                {/* Growth Metric Showcase */}
                <div className="py-5 space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-[#D6DEEF]">Diagnostic Skill Readiness</span>
                      <span className="font-semibold text-[#657BFA]">88% (Opportunity Ready)</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#243356] overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#657BFA] to-[#A18AF5] rounded-full transition-all duration-1000" style={{ width: '88%' }} />
                    </div>
                  </div>

                  {/* Verified Skill Badges */}
                  <div>
                    <div className="text-xs text-[#D6DEEF] mb-2 font-medium">Verified Skill Stack</div>
                    <div className="flex flex-wrap gap-1.5">
                      {['React 19', 'TypeScript', 'REST APIs', 'Node.js', 'AI Agents'].map((skill, idx) => (
                        <span 
                          key={skill}
                          className={`text-xs px-2.5 py-1 rounded-lg font-medium border ${
                            idx === 0 
                              ? 'bg-[#657BFA]/20 text-[#DDE2FF] border-[#657BFA]/40' 
                              : idx === 4
                              ? 'bg-[#A18AF5]/20 text-[#F3E8FF] border-[#A18AF5]/40'
                              : 'bg-[#243356] text-[#D6DEEF] border-[#394B73]'
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Opportunity Milestone Snippet */}
                  <div className="p-3 rounded-xl bg-[#1E2B4D] border border-[#29385C] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#FF986B]/20 flex items-center justify-center text-[#FF986B]">
                        <Trophy className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white">Next Priority Gap: REST APIs</div>
                        <div className="text-[10.5px] text-[#D6DEEF]">Close with 1 coding challenge (+25 SC)</div>
                      </div>
                    </div>
                    <Link
                      to="/challenges"
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                      title="View challenge"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Panel Footer */}
                <div className="pt-4 border-t border-[#29385C] flex items-center justify-between text-xs text-[#D6DEEF]">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Cryptographically Verified Proofs</span>
                  </div>
                  <span className="font-semibold text-white">145 SkillCredits</span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
