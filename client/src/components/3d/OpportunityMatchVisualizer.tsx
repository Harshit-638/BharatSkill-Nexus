import React, { useState, useEffect } from 'react';
import { Check, Sparkles } from 'lucide-react';
import Badge from '../ui/Badge';

interface OpportunityMatchVisualizerProps {
  opportunityTitle: string;
  matchScore: number;
  skills: { name: string; status: 'matched' | 'gap'; category?: string }[];
  breakdown: {
    skillCompatibility: number;
    evidenceConfidence: number;
    eligibility: number;
    experience: number;
  };
  className?: string;
}

export const OpportunityMatchVisualizer: React.FC<OpportunityMatchVisualizerProps> = ({
  opportunityTitle,
  matchScore,
  skills,
  breakdown,
  className = '',
}) => {
  const [animationStep, setAnimationStep] = useState<'analyzing' | 'matched'>('analyzing');

  useEffect(() => {
    // 350ms smooth transition from skill analysis to resolved match
    const timer = setTimeout(() => {
      setAnimationStep('matched');
    }, 450);
    return () => clearTimeout(timer);
  }, [matchScore]);

  return (
    <div className={`p-5 rounded-card border border-[#D6DDEC] bg-white space-y-4 shadow-sm ${className}`}>
      {/* Visual Pipeline Header: SKILLS -> MATCHING -> OPPORTUNITY */}
      <div className="flex items-center justify-between text-xs pb-3 border-b border-[#D6DDEC]">
        <div className="flex items-center gap-2 text-[#53617B] font-medium">
          <span className="font-semibold text-[#17213D]">Your Skills</span>
          <span>→</span>
          <span className="text-[#657BFA] font-semibold flex items-center gap-1">
            <Sparkles className="w-3 h-3 animate-spin" />
            Requirement Calibration
          </span>
          <span>→</span>
          <span className="font-semibold text-[#17213D] truncate max-w-[140px]">
            {opportunityTitle}
          </span>
        </div>

        <span className="text-[11px] font-bold text-[#53617B] uppercase tracking-wider">
          Evidence Match
        </span>
      </div>

      {/* Animated Skill Chips Flow */}
      <div>
        <div className="text-[11px] font-semibold text-[#53617B] uppercase tracking-wider mb-2">
          Calibrated Requirements
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => {
            const isMatched = skill.status === 'matched';
            return (
              <div
                key={skill.name}
                style={{
                  animationDelay: `${index * 80}ms`,
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all duration-300 animate-fade-in-up ${
                  animationStep === 'matched'
                    ? isMatched
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-300 shadow-xs'
                      : 'bg-[#FFF3ED] text-[#17213D] border-[#FF986B]/30 shadow-xs'
                    : 'bg-[#E9EDF6] text-[#53617B] border-[#D6DDEC]'
                }`}
              >
                {isMatched ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
                ) : (
                  <span className="text-[#FF986B] font-bold">⚠</span>
                )}
                <span>{skill.name}</span>
                <span className="text-[10px] font-normal text-[#53617B]">
                  {isMatched ? 'Verified' : 'Target Gap'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Structured Readiness Breakdown */}
      <div className="p-4 rounded-card bg-[#E9EDF6]/40 border border-[#D6DDEC] space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#53617B] tracking-wider">
              Overall Calibrated Fit
            </span>
            <div className="text-2xl font-bold text-[#17213D] mt-0.5">
              {matchScore}% Match
            </div>
          </div>
          <Badge variant={matchScore >= 85 ? 'success' : 'coral'} size="sm">
            {matchScore >= 85 ? 'High Readiness' : 'Gap to Close'}
          </Badge>
        </div>

        {/* Animated Progress Bars */}
        <div className="space-y-2 pt-1 text-xs">
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-[#53617B]">Skill Compatibility</span>
              <span className="font-bold text-[#17213D]">{breakdown.skillCompatibility}%</span>
            </div>
            <div className="w-full bg-[#D6DDEC] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#657BFA] h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: `${breakdown.skillCompatibility}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-[#53617B]">Evidence Confidence</span>
              <span className="font-bold text-[#17213D]">{breakdown.evidenceConfidence}%</span>
            </div>
            <div className="w-full bg-[#D6DDEC] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-emerald-600 h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: `${breakdown.evidenceConfidence}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-[#53617B]">Eligibility Verification</span>
              <span className="font-bold text-[#17213D]">{breakdown.eligibility}%</span>
            </div>
            <div className="w-full bg-[#D6DDEC] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#17213D] h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: `${breakdown.eligibility}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpportunityMatchVisualizer;
