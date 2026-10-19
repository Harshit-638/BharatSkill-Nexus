import React from 'react';
import { Check, AlertTriangle, X } from 'lucide-react';

export type MatchTier = 'Strong' | 'Partial' | 'Missing';

interface MatchScoreProps {
  score: number;
  explanation?: string;
  breakdown?: {
    skills?: MatchTier;
    evidence?: MatchTier;
    eligibility?: MatchTier;
    experience?: MatchTier;
  };
  compact?: boolean;
  className?: string;
}

export const MatchScore: React.FC<MatchScoreProps> = ({
  score,
  explanation,
  breakdown = {
    skills: 'Strong',
    evidence: 'Strong',
    eligibility: 'Strong',
    experience: 'Partial',
  },
  compact = false,
  className = '',
}) => {
  const getScoreColor = (val: number) => {
    if (val >= 85) return 'text-[#166534] bg-[#DCFCE7] border-[#86EFAC]';
    if (val >= 65) return 'text-[#92400E] bg-[#FEF3C7] border-[#FDE68A]';
    return 'text-[#17213D] bg-[#DDE2FF] border-[#657BFA]/30';
  };

  const getStatusIcon = (status: MatchTier) => {
    switch (status) {
      case 'Strong':
        return <Check className="w-3.5 h-3.5 text-[#166534] stroke-[2.5]" />;
      case 'Partial':
        return <AlertTriangle className="w-3.5 h-3.5 text-[#92400E] stroke-[2.5]" />;
      case 'Missing':
        return <X className="w-3.5 h-3.5 text-[#991B1B] stroke-[2.5]" />;
    }
  };

  const getStatusLabel = (status: MatchTier, item: string) => {
    if (item === 'Eligibility') {
      return status === 'Strong' ? 'Complete' : status === 'Partial' ? 'Pending' : 'Ineligible';
    }
    return status === 'Strong' ? 'Strong' : status === 'Partial' ? 'Developing' : 'Missing';
  };

  if (compact) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getScoreColor(
          score
        )} ${className}`}
      >
        <span>{score}% Match</span>
      </span>
    );
  }

  return (
    <div className={`p-4 bg-[#F8FAFC] rounded-card border border-[#D6DDEC] ${className}`}>
      <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#D6DDEC]">
        <div>
          <span className="text-xs font-medium text-[#53617B] uppercase tracking-wider">
            Match Assessment
          </span>
          <div className="text-2xl font-bold text-[#17213D] mt-0.5 flex items-baseline gap-2">
            <span>{score}% Match</span>
            <span className="text-xs font-normal text-[#53617B]">
              {score >= 85 ? 'High Fit' : score >= 65 ? 'Moderate Fit' : 'Foundation Level'}
            </span>
          </div>
        </div>

        <div
          className={`px-3 py-1 rounded-lg text-xs font-semibold border ${getScoreColor(
            score
          )}`}
        >
          {score >= 85 ? 'Opportunity Ready' : score >= 65 ? 'Gap to Close' : 'Skill Building'}
        </div>
      </div>

      {/* Structured 4-pillar explainable breakdown */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-3 text-xs border-b border-[#D6DDEC]">
        <div className="flex items-center gap-1.5">
          {getStatusIcon(breakdown.skills || 'Strong')}
          <span className="text-[#53617B]">Skills:</span>
          <span className="font-semibold text-[#17213D]">
            {getStatusLabel(breakdown.skills || 'Strong', 'Skills')}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {getStatusIcon(breakdown.evidence || 'Strong')}
          <span className="text-[#53617B]">Evidence:</span>
          <span className="font-semibold text-[#17213D]">
            {getStatusLabel(breakdown.evidence || 'Strong', 'Evidence')}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {getStatusIcon(breakdown.eligibility || 'Strong')}
          <span className="text-[#53617B]">Eligibility:</span>
          <span className="font-semibold text-[#17213D]">
            {getStatusLabel(breakdown.eligibility || 'Strong', 'Eligibility')}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {getStatusIcon(breakdown.experience || 'Partial')}
          <span className="text-[#53617B]">Experience:</span>
          <span className="font-semibold text-[#17213D]">
            {getStatusLabel(breakdown.experience || 'Partial', 'Experience')}
          </span>
        </div>
      </div>

      {explanation && (
        <p className="text-xs text-[#53617B] pt-2.5 leading-relaxed">
          {explanation}
        </p>
      )}
    </div>
  );
};

export default MatchScore;
