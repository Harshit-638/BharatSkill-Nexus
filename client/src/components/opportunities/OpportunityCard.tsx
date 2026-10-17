import React from 'react';
import {
  Calendar,
  Building2,
  Award,
  ArrowRight,
  Bookmark,
  Check,
  AlertTriangle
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
    if (score >= 85) return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    if (score >= 70) return 'bg-blue-50 text-blue-800 border-blue-200';
    return 'bg-amber-50 text-amber-800 border-amber-200';
  };

  const strongMatches = opportunity.whyThisMatch?.strongMatches || opportunity.requiredSkills.slice(0, 2);
  const gaps = opportunity.whyThisMatch?.skillsToImprove || opportunity.requiredSkills.slice(2, 3);

  return (
    <Card hoverable onClick={() => onViewDetails(opportunity)} className="flex flex-col justify-between">
      <CardBody className="p-5 space-y-3.5">
        {/* Top meta row */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span className="font-semibold text-slate-700 truncate">
                {opportunity.organization}
              </span>
              <span>•</span>
              <Badge variant="neutral" size="sm">
                {opportunity.category}
              </Badge>
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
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
        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
          {opportunity.description}
        </p>

        {/* Skills Matched & Gaps breakdown (Section 18) */}
        <div>
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Skills Breakdown
          </div>
          <div className="flex flex-wrap gap-1.5">
            {strongMatches.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 text-emerald-800 border border-emerald-200"
              >
                <Check className="w-3 h-3 text-emerald-600 stroke-[2.5]" />
                <span>{skill}</span>
              </span>
            ))}
            {gaps.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-200"
              >
                <span className="text-amber-600 font-bold">⚠</span>
                <span>{skill}</span>
              </span>
            ))}
          </div>
        </div>
      </CardBody>

      {/* Footer with key metrics and action */}
      <CardFooter className="py-3 px-5 flex items-center justify-between text-xs bg-slate-50/70">
        <div className="flex items-center gap-3 text-slate-500">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>{opportunity.deadline}</span>
          </span>
          <span className="font-semibold text-slate-700">
            {opportunity.stipendOrReward}
          </span>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="text-blue-600 hover:text-blue-700 font-semibold"
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(opportunity);
          }}
          icon={<ArrowRight className="w-3.5 h-3.5" />}
          iconPosition="right"
        >
          View Match
        </Button>
      </CardFooter>
    </Card>
  );
};

export default OpportunityCard;
