import React from 'react';
import { 
  Bot, 
  Zap, 
  ShieldCheck, 
  Layers, 
  Cpu, 
  Terminal,
  Check,
  Sparkles
} from 'lucide-react';

export const AgenticSection: React.FC = () => {
  const diagnosticSteps = [
    { label: 'Skill Profile', sub: 'Input Stack & Evidence', icon: Cpu, color: 'text-[#657BFA] bg-[#657BFA]/20 border-[#657BFA]/40' },
    { label: 'Diagnostic Engine', sub: 'Readiness Scoring', icon: Bot, color: 'text-[#A18AF5] bg-[#A18AF5]/20 border-[#A18AF5]/40' },
    { label: 'Verification', sub: 'Cryptographic Proof Hash', icon: Zap, color: 'text-[#FF986B] bg-[#FF986B]/20 border-[#FF986B]/40' },
    { label: 'Opportunity Match', sub: 'Calibrated Ranking', icon: ShieldCheck, color: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/40' },
    { label: 'Actionable Roadmap', sub: '7-Day Milestones', icon: Check, color: 'text-[#DDE2FF] bg-[#657BFA]/20 border-[#657BFA]/40' },
  ];

  return (
    <section className="py-20 md:py-24 bg-[#17213D] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-[#657BFA]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-[#A18AF5]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#A18AF5]/20 text-[#A18AF5] border border-[#A18AF5]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#A18AF5]" />
            <span>Diagnostic Intelligence</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Intelligence That{' '}
            <span className="bg-gradient-to-r from-[#657BFA] via-[#A18AF5] to-[#FF986B] bg-clip-text text-transparent">
              Empowers Action.
            </span>
          </h2>
          <p className="text-[#D6DEEF] text-base leading-relaxed">
            BharatSkill Nexus doesn't just display static listings. Our diagnostic engine evaluates your evidence, calculates readiness percentages, and outlines clear milestones to unlock target opportunities.
          </p>
        </div>

        {/* 2 Architecture Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          
          {/* Card 1: Diagnostic AI Engine */}
          <div className="bg-[#1E2B4D] border border-[#29385C] rounded-2xl p-7 sm:p-8 relative overflow-hidden shadow-lg group hover:border-[#657BFA]/60 transition-all">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="p-3 rounded-xl bg-[#657BFA]/20 border border-[#657BFA]/40 text-[#657BFA]">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Diagnostic AI Engine</h3>
                <span className="text-xs text-[#657BFA] font-mono font-medium">Explainable Readiness Analysis</span>
              </div>
            </div>

            <p className="text-[#D6DEEF] text-sm leading-relaxed mb-6">
              Evaluates student skill stacks against real employer criteria. Instead of a generic fit score, you receive a 4-pillar breakdown (Skills, Evidence, Eligibility, Experience) showing exactly what gaps remain.
            </p>

            <div className="space-y-2.5 text-xs text-[#D6DEEF]">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#243356] border border-[#394B73]">
                <Terminal className="w-4 h-4 text-[#657BFA] shrink-0" />
                <span>Explainable match scoring across hackathons, bounties & roles</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#243356] border border-[#394B73]">
                <Layers className="w-4 h-4 text-[#A18AF5] shrink-0" />
                <span>Identification of high-leverage skill gaps before you apply</span>
              </div>
            </div>
          </div>

          {/* Card 2: Verifiable Proof Architecture */}
          <div className="bg-[#1E2B4D] border border-[#29385C] rounded-2xl p-7 sm:p-8 relative overflow-hidden shadow-lg group hover:border-[#A18AF5]/60 transition-all">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="p-3 rounded-xl bg-[#A18AF5]/20 border border-[#A18AF5]/40 text-[#A18AF5]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Verified Proof Architecture</h3>
                <span className="text-xs text-[#A18AF5] font-mono font-medium">Tamper-Proof Credential Records</span>
              </div>
            </div>

            <p className="text-[#D6DEEF] text-sm leading-relaxed mb-6">
              Every solved challenge, verified mentorship session, and GitHub project milestone can generate a verifiable proof hash, creating an immutable student skill record without third-party fees.
            </p>

            <div className="space-y-2.5 text-xs text-[#D6DEEF]">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#243356] border border-[#394B73]">
                <Zap className="w-4 h-4 text-[#FF986B] shrink-0" />
                <span>Direct GitHub repository and unit test verification</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#243356] border border-[#394B73]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero cryptocurrency or financial integration required</span>
              </div>
            </div>
          </div>

        </div>

        {/* Diagnostic Flow Line */}
        <div className="p-6 rounded-2xl bg-[#1E2B4D] border border-[#29385C]">
          <div className="text-xs font-mono uppercase tracking-wider text-[#D6DEEF] mb-4 text-center font-bold">
            Verification & Execution Pipeline
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {diagnosticSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.label} className="p-3 rounded-xl bg-[#243356] border border-[#394B73] text-center">
                  <div className={`w-8 h-8 mx-auto rounded-lg border flex items-center justify-center mb-2 ${step.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-xs font-bold text-white truncate">{step.label}</div>
                  <div className="text-[10.5px] text-[#D6DEEF] truncate mt-0.5">{step.sub}</div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AgenticSection;
