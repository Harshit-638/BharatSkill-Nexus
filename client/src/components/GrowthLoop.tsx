import React from 'react';
import { 
  BookOpen, 
  Hammer, 
  Share2, 
  Coins, 
  Target, 
  TrendingUp, 
  Repeat,
  ArrowRight
} from 'lucide-react';
import Badge from './ui/Badge';

export const GrowthLoop: React.FC = () => {
  const loopNodes = [
    { title: 'LEARN', desc: 'Master new topics through verified courses and peer mentorship', icon: BookOpen, color: 'text-[#657BFA] border-[#657BFA]/30 bg-[#DDE2FF]' },
    { title: 'BUILD', desc: 'Craft real applications and verify evidence on GitHub', icon: Hammer, color: 'text-[#A18AF5] border-[#A18AF5]/30 bg-[#F3E8FF]' },
    { title: 'CONTRIBUTE', desc: 'Host peer reviews and assist junior builders', icon: Share2, color: 'text-teal-700 border-teal-300 bg-teal-50' },
    { title: 'EARN', desc: 'Collect non-monetary SkillCredits for verified help', icon: Coins, color: 'text-[#FF986B] border-[#FF986B]/30 bg-[#FFF3ED]' },
    { title: 'GET MATCHED', desc: 'Receive explainable match percentages for top hackathons', icon: Target, color: 'text-emerald-700 border-emerald-300 bg-emerald-50' },
    { title: 'UPSKILL', desc: 'Close prioritized skill gaps via 7-day roadmaps', icon: TrendingUp, color: 'text-[#657BFA] border-[#657BFA]/30 bg-[#DDE2FF]' },
  ];

  return (
    <section className="py-20 bg-white border-t border-[#D6DDEC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <Badge variant="coral">
            <Repeat className="w-3.5 h-3.5" />
            <span>Self-Sustaining Cycle</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-black text-[#17213D] tracking-tight">
            Your Growth Creates{' '}
            <span className="bg-gradient-to-r from-[#657BFA] via-[#A18AF5] to-[#FF986B] bg-clip-text text-transparent">
              More Growth.
            </span>
          </h2>
          <p className="text-[#53617B] text-base leading-relaxed">
            Every solved challenge, peer session, and project milestone feeds directly into your verified readiness score.
          </p>
        </div>

        {/* Continuous Cycle Graphic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 relative">
          {loopNodes.map((node, index) => {
            const Icon = node.icon;
            return (
              <div 
                key={node.title}
                className="relative bg-[#E9EDF6]/40 hover:bg-white border border-[#D6DDEC] hover:border-[#657BFA] rounded-2xl p-5 flex flex-col justify-between group shadow-sm transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono font-bold text-[#53617B]">0{index + 1}</span>
                    <div className={`p-2 rounded-xl border ${node.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-[#17213D] mb-1.5 tracking-wide">
                    {node.title}
                  </h3>
                  <p className="text-xs text-[#53617B] leading-relaxed">
                    {node.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#D6DDEC] flex items-center justify-between text-[11px] text-[#53617B]">
                  <span className="text-[10px] uppercase font-semibold">Step {index + 1}</span>
                  {index < loopNodes.length - 1 ? (
                    <ArrowRight className="w-3.5 h-3.5 text-[#53617B]/60 hidden lg:block" />
                  ) : (
                    <span title="Loops back to Step 1" className="hidden lg:inline-flex">
                      <Repeat className="w-3.5 h-3.5 text-[#FF986B]" />
                    </span>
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

export default GrowthLoop;
