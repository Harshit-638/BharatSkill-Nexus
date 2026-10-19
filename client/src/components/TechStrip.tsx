import React from 'react';
import { Bot, Users, Coins, Zap, ShieldCheck } from 'lucide-react';

export const TechStrip: React.FC = () => {
  const badges = [
    { name: 'AI Opportunity Matching', icon: Bot, color: 'text-[#657BFA] bg-[#DDE2FF] border-[#657BFA]/30' },
    { name: 'Peer Mentorship', icon: Users, color: 'text-[#A18AF5] bg-[#F3E8FF] border-[#A18AF5]/30' },
    { name: 'SkillCredits Reputation', icon: Coins, color: 'text-[#FF986B] bg-[#FFF3ED] border-[#FF986B]/30' },
    { name: '7-Day Growth Roadmap', icon: Zap, color: 'text-[#657BFA] bg-[#DDE2FF] border-[#657BFA]/30' },
    { name: 'Verified Project Evidence', icon: ShieldCheck, color: 'text-emerald-700 bg-emerald-50 border-emerald-300' },
  ];

  return (
    <section className="border-y border-[#D6DDEC] bg-white py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="text-xs uppercase tracking-widest text-[#53617B] font-bold text-center lg:text-left">
            Built for India’s next generation of student builders
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {badges.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.name}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold shadow-xs ${b.color}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{b.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStrip;
