import React from 'react';
import { Check, AlertTriangle, X, ShieldCheck } from 'lucide-react';

export type SkillStatus = 'matched' | 'gap' | 'missing' | 'neutral';

interface SkillChipProps {
  name: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced' | string;
  status?: SkillStatus;
  evidenceCount?: number;
  confidence?: 'High' | 'Medium' | 'Developing';
  onClick?: () => void;
  className?: string;
  compact?: boolean;
}

export const SkillChip: React.FC<SkillChipProps> = ({
  name,
  level,
  status = 'neutral',
  evidenceCount,
  confidence,
  onClick,
  className = '',
  compact = false,
}) => {
  const statusStyles: Record<SkillStatus, { container: string; icon: React.ReactNode }> = {
    matched: {
      container: 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100',
      icon: <Check className="w-3.5 h-3.5 text-emerald-700 stroke-[2.5]" />,
    },
    gap: {
      container: 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100',
      icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-700 stroke-[2.5]" />,
    },
    missing: {
      container: 'bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100',
      icon: <X className="w-3.5 h-3.5 text-rose-700 stroke-[2.5]" />,
    },
    neutral: {
      container: 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50',
      icon: null,
    },
  };

  const current = statusStyles[status];

  if (compact) {
    return (
      <span
        onClick={onClick}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
          onClick ? 'cursor-pointer' : ''
        } ${current.container} ${className}`}
      >
        {current.icon}
        <span>{name}</span>
        {evidenceCount !== undefined && evidenceCount > 0 && (
          <span className="text-[10px] text-slate-500 font-normal">
            ({evidenceCount})
          </span>
        )}
      </span>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center justify-between gap-3 px-3 py-2 rounded-lg border transition-all ${
        onClick ? 'cursor-pointer hover:shadow-sm' : ''
      } ${current.container} ${className}`}
    >
      <div className="flex items-center gap-2">
        {current.icon}
        <div>
          <div className="text-xs font-semibold leading-tight">{name}</div>
          {level && <div className="text-[11px] text-slate-500">{level}</div>}
        </div>
      </div>

      {(evidenceCount !== undefined || confidence) && (
        <div className="flex items-center gap-1 text-[11px] text-slate-500 shrink-0">
          {confidence === 'High' && (
            <span title="High Evidence Confidence">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            </span>
          )}
          {evidenceCount !== undefined && (
            <span>{evidenceCount} {evidenceCount === 1 ? 'evidence' : 'evidences'}</span>
          )}
        </div>
      )}
    </div>
  );
};

export default SkillChip;
