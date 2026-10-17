import React from 'react';
import { FolderGit2, Trophy, Users, BookOpen, CheckCircle2 } from 'lucide-react';

export type EvidenceType = 'project' | 'challenge' | 'peer_review' | 'learning';

interface EvidenceBadgeProps {
  type: EvidenceType;
  title: string;
  date?: string;
  confidence?: 'High' | 'Medium' | 'Developing';
  verified?: boolean;
  className?: string;
}

export const EvidenceBadge: React.FC<EvidenceBadgeProps> = ({
  type,
  title,
  date,
  confidence = 'High',
  verified = true,
  className = '',
}) => {
  const meta: Record<EvidenceType, { label: string; icon: React.ReactNode; color: string }> = {
    project: {
      label: 'Project Evidence',
      icon: <FolderGit2 className="w-3.5 h-3.5 text-blue-600" />,
      color: 'bg-blue-50/60 text-blue-900 border-blue-200',
    },
    challenge: {
      label: 'Challenge Proof',
      icon: <Trophy className="w-3.5 h-3.5 text-amber-600" />,
      color: 'bg-amber-50/60 text-amber-900 border-amber-200',
    },
    peer_review: {
      label: 'Peer Validation',
      icon: <Users className="w-3.5 h-3.5 text-purple-600" />,
      color: 'bg-purple-50/60 text-purple-900 border-purple-200',
    },
    learning: {
      label: 'Course Completion',
      icon: <BookOpen className="w-3.5 h-3.5 text-emerald-600" />,
      color: 'bg-emerald-50/60 text-emerald-900 border-emerald-200',
    },
  };

  const current = meta[type];

  return (
    <div
      className={`p-3 rounded-lg border text-xs flex items-start justify-between gap-3 ${current.color} ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <div className="mt-0.5 shrink-0">{current.icon}</div>
        <div>
          <div className="font-semibold text-slate-900 leading-snug">{title}</div>
          <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500">
            <span>{current.label}</span>
            {date && <span>• {date}</span>}
            {confidence && (
              <span className="font-medium text-slate-600">• {confidence} Confidence</span>
            )}
          </div>
        </div>
      </div>

      {verified && (
        <span
          title="Evidence Verified"
          className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 shrink-0 bg-white/80 px-2 py-0.5 rounded-full border border-emerald-200"
        >
          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
          <span>Verified</span>
        </span>
      )}
    </div>
  );
};

export default EvidenceBadge;
