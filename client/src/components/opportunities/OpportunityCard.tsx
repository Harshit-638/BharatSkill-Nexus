import React from 'react';
import {
  Calendar,
  Building2,
  Award,
  ArrowRight,
  Check,
  AlertTriangle,
  Briefcase
} from 'lucide-react';
import { OpportunityMatchResult } from '../../types/api';
import Card, { CardBody, CardFooter } from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

interface OpportunityCardProps {
  opportunity: OpportunityMatchResult;
  isSaved?: boolean;
  onToggleSave?: (id: string) => void;
  onViewDetails: (opportunity: OpportunityMatchResult) => void;
  onPrepareApply?: (opportunity: OpportunityMatchResult) => void;
}

export const OpportunityCard: React.FC<OpportunityCardProps> = ({
  opportunity,
  isSaved = false,
  onToggleSave,
  onViewDetails,
  onPrepareApply,
}) => {
  const matchScore = opportunity.matchPercentage || 75;

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]';
    if (score >= 70) return 'bg-[#DDE2FF] text-[#17213D] border-[#657BFA]/30';
    return 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]';
  };

  const strongMatches = opportunity.whyThisMatch?.strongMatches || opportunity.requiredSkills.slice(0, 2);
  const gaps = opportunity.whyThisMatch?.skillsToImprove || opportunity.requiredSkills.slice(2, 3);

  return (
    <Card hoverable onClick={() => onViewDetails(opportunity)} className="flex flex-col justify-between group">
      <CardBody className="p-5 space-y-3.5">
        {/* Top meta row */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#53617B] mb-1">
              <span className="font-semibold text-[#17213D] truncate">
                {opportunity.organization}
              </span>
              <span>•</span>
              <Badge variant="neutral" size="sm">
                {opportunity.category}
              </Badge>
            </div>
            <h3 className="text-base font-bold text-[#17213D] leading-snug group-hover:text-[#657BFA] transition-colors">
              {opportunity.title}
            </h3>
          </div>

          <div
            className={`px-2.5 py-1 rounded-full text-xs font-bold border shrink-0 ${getScoreColor(
              matchScore
            )}`}
          >
            {matchScore}% Match
          </div>
        </div>

        {/* Short description */}
        <p className="text-xs text-[#53617B] line-clamp-2 leading-relaxed">
          {opportunity.description}
        </p>

        {/* Skills Matched & Gaps breakdown */}
        <div>
          <div className="text-[11px] font-semibold text-[#53617B] uppercase tracking-wider mb-1.5">
            Skills Breakdown
          </div>
          <div className="flex flex-wrap gap-1.5">
            {strongMatches.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]"
              >
                <Check className="w-3 h-3 text-[#166534] stroke-[2.5]" />
                <span>{skill}</span>
              </span>
            ))}
            {gaps.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]"
              >
                <span className="text-[#92400E] font-bold">⚠</span>
                <span>{skill}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Location & Deadline metadata */}
        <div className="pt-2 border-t border-[#D6DDEC] flex items-center justify-between text-[11px] text-[#53617B]">
          <div className="flex items-center gap-1 truncate">
            <Briefcase className="w-3 h-3 text-[#657BFA]" />
            <span className="truncate">{opportunity.location}</span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <Calendar className="w-3 h-3 text-[#FF986B]" />
            <span>{opportunity.deadline}</span>
          </div>
        </div>
      </CardBody>

      <CardFooter className="flex items-center justify-between">
        <span className="text-xs font-bold text-[#FF986B]">
          {opportunity.stipendOrReward}
        </span>
        <Button
          variant="outline"
          size="sm"
          className="text-xs"
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(opportunity);
          }}
          icon={<ArrowRight className="w-3.5 h-3.5" />}
          iconPosition="right"
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
};

export default OpportunityCard;
