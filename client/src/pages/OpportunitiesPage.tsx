import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Briefcase,
  Trophy,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
  ArrowRight,
  RefreshCw
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import { OpportunityMatchResult, OpportunityStats } from '../types/api';
import { fetchMatchedOpportunities } from '../services/api';
import OpportunityCard from '../components/opportunities/OpportunityCard';
import OpportunityDetailModal from '../components/opportunities/OpportunityDetailModal';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';

export const OpportunitiesPage: React.FC = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  const [opportunities, setOpportunities] = useState<OpportunityMatchResult[]>([]);
  const [stats, setStats] = useState<OpportunityStats>({
    totalOpportunities: 0,
    bestMatchScore: 0,
    unlockedCount: 0,
    topInDemandSkills: [],
  });
  const [isLoading, setIsLoading] = useState(true);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedMode, setSelectedMode] = useState('All');
  const [minMatch, setMinMatch] = useState<number>(0);

  // Modal State
  const [selectedOpportunity, setSelectedOpportunity] = useState<OpportunityMatchResult | null>(null);

  useEffect(() => {
    setIsLoading(true);
    fetchMatchedOpportunities(user)
      .then((res) => {
        if (res.data) {
          setOpportunities(res.data);
          if (res.stats) setStats(res.stats);
        }
      })
      .catch((err) => {
        console.error('Failed to load opportunities:', err);
      })
      .finally(() => setIsLoading(false));
  }, [user]);

  const categories = ['All', 'Hackathon', 'Internship', 'Open Source', 'Bounty', 'Fellowship'];
  const skillFilters = ['All', 'React', 'JavaScript', 'Python', 'C++', 'REST APIs', 'Node.js'];
  const levelFilters = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  // Filter logic
  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((opp) => {
      // Search text
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = opp.title.toLowerCase().includes(q);
        const matchesOrg = opp.organization.toLowerCase().includes(q);
        const matchesSkills = opp.requiredSkills.some((s) => s.toLowerCase().includes(q));
        if (!matchesTitle && !matchesOrg && !matchesSkills) return false;
      }

      // Category
      if (selectedCategory !== 'All' && opp.category !== selectedCategory) {
        return false;
      }

      // Skill
      if (selectedSkill !== 'All' && !opp.requiredSkills.includes(selectedSkill)) {
        return false;
      }

      // Level
      if (selectedLevel !== 'All' && opp.difficulty !== selectedLevel) {
        return false;
      }

      // Mode
      if (selectedMode !== 'All') {
        if (selectedMode === 'Remote' && !opp.location.toLowerCase().includes('remote')) return false;
        if (selectedMode === 'Hybrid' && !opp.location.toLowerCase().includes('hybrid')) return false;
      }

      // Min Match
      if (opp.matchPercentage < minMatch) {
        return false;
      }

      return true;
    });
  }, [opportunities, searchQuery, selectedCategory, selectedSkill, selectedLevel, selectedMode, minMatch]);

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Page Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Opportunities
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Find opportunities that match what you can demonstrate.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-600">
            <span className="text-slate-400 block text-[10px] uppercase font-semibold">Total Indexed</span>
            <span className="text-sm font-bold text-slate-900">{opportunities.length}</span>
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
            <span className="text-emerald-700 block text-[10px] uppercase font-semibold">Best Match</span>
            <span className="text-sm font-bold text-emerald-800">
              {stats.bestMatchScore || (opportunities[0]?.matchPercentage ?? 93)}%
            </span>
          </div>
        </div>
      </div>

      {/* 2. Search & Filter Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search hackathons, internships, fellowships by title, organization or required skill..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50/50 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        {/* Filter chips row */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mr-1">
            Type:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}

          <div className="h-4 w-px bg-slate-200 mx-1 hidden sm:block" />

          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mr-1 hidden sm:inline-block">
            Skill:
          </span>
          <select
            value={selectedSkill}
            onChange={(e) => setSelectedSkill(e.target.value)}
            className="px-2.5 py-1 rounded-md border border-slate-200 bg-white text-slate-700 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {skillFilters.map((s) => (
              <option key={s} value={s}>
                {s === 'All' ? 'All Skills' : s}
              </option>
            ))}
          </select>

          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="px-2.5 py-1 rounded-md border border-slate-200 bg-white text-slate-700 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {levelFilters.map((l) => (
              <option key={l} value={l}>
                {l === 'All' ? 'All Difficulties' : `${l} Level`}
              </option>
            ))}
          </select>

          {/* Reset button if active filters */}
          {(searchQuery || selectedCategory !== 'All' || selectedSkill !== 'All' || selectedLevel !== 'All') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedSkill('All');
                setSelectedLevel('All');
                setMinMatch(0);
              }}
              className="text-[11px] text-blue-600 hover:underline font-medium ml-auto"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* 3. Opportunities List */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-48 rounded-xl bg-white border border-slate-200 animate-pulse p-5 space-y-4"
            >
              <div className="h-4 bg-slate-100 rounded w-1/3" />
              <div className="h-6 bg-slate-100 rounded w-3/4" />
              <div className="h-10 bg-slate-50 rounded" />
            </div>
          ))}
        </div>
      ) : filteredOpportunities.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="w-6 h-6" />}
          title="No matching opportunities found"
          description="Try broadening your search query, clearing filters, or adding skills to your profile to unlock additional opportunities."
          actionText="Clear All Filters"
          onAction={() => {
            setSearchQuery('');
            setSelectedCategory('All');
            setSelectedSkill('All');
            setSelectedLevel('All');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredOpportunities.map((opportunity) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
              onViewDetails={(opp) => setSelectedOpportunity(opp)}
              onPrepareApply={(opp) => {
                setSelectedOpportunity(opp);
              }}
            />
          ))}
        </div>
      )}

      {/* 4. Opportunity Detail Modal */}
      {selectedOpportunity && (
        <OpportunityDetailModal
          opportunity={selectedOpportunity}
          isOpen={!!selectedOpportunity}
          onClose={() => setSelectedOpportunity(null)}
          onApplyClick={() => {
            setSelectedOpportunity(null);
            navigate('/roadmap');
          }}
        />
      )}
    </div>
  );
};

export default OpportunitiesPage;
