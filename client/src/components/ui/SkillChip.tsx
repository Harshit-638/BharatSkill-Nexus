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
      container: 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC] hover:bg-[#BBF7D0]',
      icon: <Check className="w-3.5 h-3.5 text-[#166534] stroke-[2.5]" />,
    },
    gap: {
      container: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A] hover:bg-[#FDE68A]',
      icon: <AlertTriangle className="w-3.5 h-3.5 text-[#92400E] stroke-[2.5]" />,
    },
    missing: {
      container: 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5] hover:bg-[#FECACA]',
      icon: <X className="w-3.5 h-3.5 text-[#991B1B] stroke-[2.5]" />,
    },
    neutral: {
      container: 'bg-white text-[#17213D] border-[#D6DDEC] hover:border-[#657BFA]/40 hover:bg-[#E9EDF6]/50',
      icon: null,
    },
  };

  const current = statusStyles[status];

  if (compact) {
    return (
      <span
        onClick={onClick}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
          onClick ? 'cursor-pointer' : ''
        } ${current.container} ${className}`}
      >
        {current.icon}
        <span>{name}</span>
        {evidenceCount !== undefined && evidenceCount > 0 && (
          <span className="text-[10px] text-[#53617B] font-normal">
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
          <div className="text-xs font-semibold leading-tight text-[#17213D]">{name}</div>
          {level && <div className="text-[11px] text-[#53617B]">{level}</div>}
        </div>
      </div>

      {(evidenceCount !== undefined || confidence) && (
        <div className="flex items-center gap-1 text-[11px] text-[#53617B] shrink-0">
          {confidence === 'High' && (
            <span title="High Evidence Confidence">
              <ShieldCheck className="w-3.5 h-3.5 text-[#166534]" />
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
