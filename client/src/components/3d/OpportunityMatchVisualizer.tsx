import React, { useState, useEffect } from 'react';
import { Check, AlertTriangle, ArrowRight, ShieldCheck, Target, Sparkles } from 'lucide-react';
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
    <div className={`p-5 rounded-xl border border-slate-200 bg-white space-y-4 shadow-sm ${className}`}>
      {/* Visual Pipeline Header: SKILLS -> MATCHING -> OPPORTUNITY */}
      <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2 text-slate-500 font-medium">
          <span className="font-semibold text-slate-900">Your Skills</span>
          <span>→</span>
          <span className="text-blue-600 font-semibold flex items-center gap-1">
            <Sparkles className="w-3 h-3 animate-spin" />
            Requirement Calibration
          </span>
          <span>→</span>
          <span className="font-semibold text-slate-900 truncate max-w-[140px]">
            {opportunityTitle}
          </span>
        </div>

        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          Evidence Match
        </span>
      </div>

      {/* Animated Skill Chips Flow */}
      <div>
        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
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
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-200 shadow-xs'
                      : 'bg-amber-50 text-amber-900 border-amber-200 shadow-xs'
                    : 'bg-slate-50 text-slate-500 border-slate-200'
                }`}
              >
                {isMatched ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
                ) : (
                  <span className="text-amber-600 font-bold">⚠</span>
                )}
                <span>{skill.name}</span>
                <span className="text-[10px] font-normal text-slate-500">
                  {isMatched ? 'Verified' : 'Target Gap'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Structured Readiness Breakdown (Section 9) */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Overall Calibrated Fit
            </span>
            <div className="text-2xl font-bold text-slate-900 mt-0.5">
              {matchScore}% Match
            </div>
          </div>
          <Badge variant={matchScore >= 85 ? 'success' : 'warning'} size="sm">
            {matchScore >= 85 ? 'High Readiness' : 'Gap to Close'}
          </Badge>
        </div>

        {/* 4 Animated Progress Bars */}
        <div className="space-y-2 pt-1 text-xs">
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-600">Skill Compatibility</span>
              <span className="font-bold text-slate-900">{breakdown.skillCompatibility}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: `${breakdown.skillCompatibility}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-600">Evidence Confidence</span>
              <span className="font-bold text-slate-900">{breakdown.evidenceConfidence}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-emerald-600 h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: `${breakdown.evidenceConfidence}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-600">Eligibility Verification</span>
              <span className="font-bold text-slate-900">{breakdown.eligibility}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-slate-700 h-full rounded-full transition-all duration-700 ease-out"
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
