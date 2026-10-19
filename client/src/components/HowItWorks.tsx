import React from 'react';
import { 
  BookOpen, 
  Trophy, 
  Compass, 
  TrendingUp, 
  ArrowRight
} from 'lucide-react';
import Badge from './ui/Badge';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Learn Targeted Skills',
      description: 'Follow personalized, step-by-step curricula mapped directly to verified industry opportunities.',
      icon: BookOpen,
      color: 'text-[#657BFA] bg-[#DDE2FF] border-[#657BFA]/30',
      badge: 'Step 1'
    },
    {
      step: '02',
      title: 'Prove With Evidence',
      description: 'Solve interactive coding challenges and attach real GitHub project artifacts as verifiable proofs.',
      icon: Trophy,
      color: 'text-[#A18AF5] bg-[#F3E8FF] border-[#A18AF5]/30',
      badge: 'Step 2'
    },
    {
      step: '03',
      title: 'Match With Intent',
      description: 'AI diagnostic algorithms analyze your verified evidence to highlight top hackathons, internships, and bounties.',
      icon: Compass,
      color: 'text-[#FF986B] bg-[#FFF3ED] border-[#FF986B]/30',
      badge: 'Step 3'
    },
    {
      step: '04',
      title: 'Grow With Community',
      description: 'Book 1-on-1 mentorship with peers, exchange feedback, and earn non-monetary SkillCredits reputation.',
      icon: TrendingUp,
      color: 'text-emerald-700 bg-emerald-50 border-emerald-300',
      badge: 'Step 4'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-24 bg-white border-b border-[#D6DDEC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <Badge variant="violet">
            The Continuous Loop
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-black text-[#17213D] tracking-tight">
            Learn. Prove. Match. Grow.
          </h2>
          <p className="text-[#53617B] text-base leading-relaxed">
            A frictionless cycle designed to transform student potential into verifiable career readiness.
          </p>
        </div>

        {/* 4-Step Visual Flow Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.step} 
                className="relative group bg-[#E9EDF6]/40 hover:bg-white rounded-2xl p-6 border border-[#D6DDEC] hover:border-[#657BFA] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-mono font-bold text-[#53617B]">
                      {item.badge}
                    </span>
                    <div className={`p-2.5 rounded-xl border ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#17213D] mb-2 group-hover:text-[#657BFA] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#53617B] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#D6DDEC] flex items-center justify-between text-[11px] text-[#53617B]">
                  <span className="font-medium">Phase {index + 1}</span>
                  {index < steps.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-[#53617B]/60 group-hover:text-[#657BFA] transition-colors hidden lg:block" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
