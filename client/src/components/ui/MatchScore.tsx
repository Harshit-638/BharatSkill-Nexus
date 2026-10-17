import React from 'react';
import { Check, AlertTriangle, X } from 'lucide-react';

export type MatchTier = 'Strong' | 'Partial' | 'Missing';

interface MatchBreakdownItem {
  label: string;
  status: MatchTier;
  detail?: string;
}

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
    if (val >= 85) return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (val >= 65) return 'text-amber-700 bg-amber-50 border-amber-200';
    return 'text-slate-700 bg-slate-100 border-slate-200';
  };

  const getStatusIcon = (status: MatchTier) => {
    switch (status) {
      case 'Strong':
        return <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />;
      case 'Partial':
        return <AlertTriangle className="w-3.5 h-3.5 text-amber-600 stroke-[2.5]" />;
      case 'Missing':
        return <X className="w-3.5 h-3.5 text-rose-600 stroke-[2.5]" />;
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
    <div className={`p-4 bg-slate-50/80 rounded-xl border border-slate-200 ${className}`}>
      <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
        <div>
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            Match Assessment
          </span>
          <div className="text-2xl font-bold text-slate-900 mt-0.5 flex items-baseline gap-2">
            <span>{score}% Match</span>
            <span className="text-xs font-normal text-slate-500">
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
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-3 text-xs border-b border-slate-200">
        <div className="flex items-center gap-1.5">
          {getStatusIcon(breakdown.skills || 'Strong')}
          <span className="text-slate-600">Skills:</span>
          <span className="font-semibold text-slate-900">
            {getStatusLabel(breakdown.skills || 'Strong', 'Skills')}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {getStatusIcon(breakdown.evidence || 'Strong')}
          <span className="text-slate-600">Evidence:</span>
          <span className="font-semibold text-slate-900">
            {getStatusLabel(breakdown.evidence || 'Strong', 'Evidence')}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {getStatusIcon(breakdown.eligibility || 'Strong')}
          <span className="text-slate-600">Eligibility:</span>
          <span className="font-semibold text-slate-900">
            {getStatusLabel(breakdown.eligibility || 'Strong', 'Eligibility')}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {getStatusIcon(breakdown.experience || 'Partial')}
          <span className="text-slate-600">Experience:</span>
          <span className="font-semibold text-slate-900">
            {getStatusLabel(breakdown.experience || 'Partial', 'Experience')}
          </span>
        </div>
      </div>

      {explanation && (
        <p className="text-xs text-slate-600 pt-2.5 leading-relaxed">
          {explanation}
        </p>
      )}
    </div>
  );
};

export default MatchScore;
