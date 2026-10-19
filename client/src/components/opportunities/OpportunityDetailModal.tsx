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

  const strongMatches = opportunity.whyThisMatch?.strongMatches || opportunity.requiredSkills.slice(0, 2);
  const gaps = opportunity.whyThisMatch?.skillsToImprove || opportunity.requiredSkills.slice(2, 3);
  const matchScore = opportunity.matchPercentage || 75;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-[#17213D]/70 backdrop-blur-sm animate-fade-in-up">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative bg-white w-full max-w-2xl rounded-card border border-[#D6DDEC] shadow-2xl overflow-hidden z-10 my-8">
        
        {/* Header */}
        <div className="p-6 border-b border-[#D6DDEC] flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#53617B] mb-1">
              <span className="font-semibold text-[#17213D]">{opportunity.organization}</span>
              <span>•</span>
              <Badge variant="brand" size="sm">{opportunity.category}</Badge>
              <span>•</span>
              <span>{opportunity.difficulty}</span>
            </div>
            <h3 className="text-xl font-bold text-[#17213D] leading-snug">
              {opportunity.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#53617B] hover:text-[#17213D] hover:bg-[#E9EDF6] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
          
          {/* Match Score Assessment */}
          <MatchScore
            score={matchScore}
            explanation={opportunity.whyThisMatch?.aiRecommendation}
          />

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#D6DDEC] text-xs">
              <span className="text-[#53617B] block">Location / Mode</span>
              <span className="font-semibold text-[#17213D] mt-0.5 block">{opportunity.location}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#D6DDEC] text-xs">
              <span className="text-[#53617B] block">Application Deadline</span>
              <span className="font-semibold text-[#FF986B] mt-0.5 block">{opportunity.deadline}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#D6DDEC] text-xs col-span-2 sm:col-span-1">
              <span className="text-[#53617B] block">Reward / Stipend</span>
              <span className="font-bold text-[#166534] mt-0.5 block">{opportunity.stipendOrReward}</span>
            </div>
          </div>

          {/* Detailed Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#53617B] mb-2">
              Opportunity Overview
            </h4>
            <p className="text-xs sm:text-sm text-[#17213D] leading-relaxed">
              {opportunity.fullDescription || opportunity.description}
            </p>
          </div>

          {/* Skills Breakdown */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#53617B] mb-2.5">
              Demonstrated Fit vs. Skill Gaps
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#DCFCE7]/70 border border-[#86EFAC]">
                <div className="font-bold text-[#166534] mb-2 flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#166534]" />
                  <span>Strong Matches ({strongMatches.length})</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {strongMatches.map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded bg-white text-[#166534] font-medium text-[11px] border border-[#86EFAC]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FEF3C7]/70 border border-[#FDE68A]">
                <div className="font-bold text-[#92400E] mb-2 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-[#92400E]" />
                  <span>Skills To Improve ({gaps.length})</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {gaps.map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded bg-white text-[#92400E] font-medium text-[11px] border border-[#FDE68A]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#F8FAFC] border-t border-[#D6DDEC] flex items-center justify-between gap-3">
          <Button variant="outline" size="sm" onClick={onClose}>
            Back to Listings
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleAction}
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="right"
          >
            Prepare in 7-Day Roadmap
          </Button>
        </div>

      </div>
    </div>
  );
};

export default OpportunityDetailModal;
