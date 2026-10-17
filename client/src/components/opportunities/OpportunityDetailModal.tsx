import React from 'react';
import {
  X,
  MapPin,
  Calendar,
  Award,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Building2,
  Check,
  Briefcase,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { OpportunityMatchResult } from '../../types/api';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import MatchScore from '../ui/MatchScore';
import OpportunityMatchVisualizer from '../3d/OpportunityMatchVisualizer';

interface OpportunityDetailModalProps {
  opportunity: OpportunityMatchResult | null;
  isOpen: boolean;
  onClose: () => void;
  isSaved?: boolean;
  onToggleSave?: (id: string) => void;
  onApplyClick?: (opportunity: OpportunityMatchResult) => void;
  onPrepareApply?: (opportunity: OpportunityMatchResult) => void;
}

export const OpportunityDetailModal: React.FC<OpportunityDetailModalProps> = ({
  opportunity,
  isOpen,
  onClose,
  isSaved = false,
  onToggleSave,
  onApplyClick,
  onPrepareApply,
}) => {
  const navigate = useNavigate();

  if (!isOpen || !opportunity) return null;

  const handleAction = () => {
    if (onApplyClick) {
      onApplyClick(opportunity);
    } else if (onPrepareApply) {
      onPrepareApply(opportunity);
    } else {
      onClose();
      navigate('/roadmap');
    }
  };

  // Build skills array for visualizer
  const matchedList = (opportunity.whyThisMatch?.strongMatches || []).map((name) => ({
    name,
    status: 'matched' as const,
  }));
  const gapsList = (opportunity.whyThisMatch?.skillsToImprove || []).map((name) => ({
    name,
    status: 'gap' as const,
  }));
  const calibratedSkills = [...matchedList, ...gapsList];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative bg-white w-full max-w-2xl rounded-xl border border-slate-200 shadow-xl overflow-hidden z-10 my-8">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1 text-xs">
              <span className="font-semibold text-slate-700">{opportunity.organization}</span>
              <span>•</span>
              <Badge variant="neutral" size="sm">
                {opportunity.category}
              </Badge>
              <span>•</span>
              <span className="text-slate-500">{opportunity.difficulty} Level</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {opportunity.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto text-xs sm:text-sm text-slate-700">
          {/* Key Facts bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
            <div>
              <span className="text-slate-500 block text-[11px]">Location</span>
              <span className="font-semibold text-slate-900 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-slate-400" />
                {opportunity.location}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Deadline</span>
              <span className="font-semibold text-slate-900 flex items-center gap-1 mt-0.5">
                <Calendar className="w-3 h-3 text-slate-400" />
                {opportunity.deadline}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Reward / Stipend</span>
              <span className="font-semibold text-slate-900 flex items-center gap-1 mt-0.5">
                <Award className="w-3 h-3 text-amber-600" />
                {opportunity.stipendOrReward}
              </span>
            </div>
          </div>

          {/* Animated Opportunity Match Visualizer (Section 8 & 9) */}
          <OpportunityMatchVisualizer
            opportunityTitle={opportunity.title}
            matchScore={opportunity.matchPercentage}
            skills={calibratedSkills}
            breakdown={{
              skillCompatibility: Math.min(95, opportunity.matchPercentage + 4),
              evidenceConfidence: Math.max(70, opportunity.matchPercentage - 6),
              eligibility: 100,
              experience: 85,
            }}
          />

          {/* Description */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-1.5">
              About This Opportunity
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {opportunity.fullDescription || opportunity.description}
            </p>
          </div>

          {/* Why You Match vs Skill Gaps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Why you match */}
            <div className="p-4 rounded-lg bg-emerald-50/50 border border-emerald-200">
              <h5 className="text-xs font-bold text-emerald-950 flex items-center gap-1.5 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Why You Match</span>
              </h5>
              <ul className="space-y-1.5 text-xs text-emerald-900">
                {(opportunity.whyThisMatch?.strongMatches || opportunity.requiredSkills.slice(0, 2)).map((m) => (
                  <li key={m} className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
                    <span className="font-medium">{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skill Gaps */}
            <div className="p-4 rounded-lg bg-amber-50/50 border border-amber-200">
              <h5 className="text-xs font-bold text-amber-950 flex items-center gap-1.5 mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>Skill Gaps to Close</span>
              </h5>
              <ul className="space-y-1.5 text-xs text-amber-900">
                {(opportunity.whyThisMatch?.skillsToImprove || opportunity.requiredSkills.slice(2, 3)).map((gap) => (
                  <li key={gap} className="flex items-center gap-1.5">
                    <span className="text-amber-600 font-bold">⚠</span>
                    <span className="font-medium">{gap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Eligibility Requirements */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-2">
              Eligibility Verification
            </h4>
            <div className="space-y-1.5 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
                <span>Currently enrolled in an Indian undergraduate / postgraduate degree</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
                <span>Demonstrated competence in core required languages</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
                <span>Available for virtual or hybrid project sprint commitments</span>
              </div>
            </div>
          </div>

          {/* 7-Day Roadmap Action Banner */}
          <div className="p-3.5 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-between gap-3 text-xs">
            <div>
              <span className="font-bold text-blue-950 block">
                Improve Your Readiness (+{100 - opportunity.matchPercentage}%)
              </span>
              <span className="text-blue-800">
                A 7-day structured roadmap is available to close remaining gaps before the deadline.
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="bg-white text-blue-700 border-blue-300 shrink-0"
              onClick={() => {
                onClose();
                navigate('/roadmap');
              }}
            >
              View Roadmap
            </Button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
          <Button variant="outline" size="sm" onClick={onClose}>
            Back to Opportunities
          </Button>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                onClose();
                navigate('/roadmap');
              }}
              icon={<BookOpen className="w-3.5 h-3.5" />}
            >
              Prepare with Roadmap
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleAction}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
              iconPosition="right"
            >
              Apply Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpportunityDetailModal;
