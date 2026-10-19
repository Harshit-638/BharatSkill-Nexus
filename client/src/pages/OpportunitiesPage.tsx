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
  RefreshCw,
  SlidersHorizontal,
  X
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

  const activeFiltersCount = (selectedCategory !== 'All' ? 1 : 0) +
    (selectedSkill !== 'All' ? 1 : 0) +
    (selectedLevel !== 'All' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedSkill('All');
    setSelectedLevel('All');
    setSelectedMode('All');
    setMinMatch(0);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in-up">
      {/* 1. Page Header */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-colors">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#DDE2FF] text-[#17213D] border border-[#657BFA]/30 mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#657BFA]" />
            <span>AI Verified Matchmaking</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17213D]">
            Explore Opportunities
          </h1>
          <p className="text-sm text-[#53617B] mt-1 max-w-xl">
            Live hackathons, paid internships, open-source bounties, and fellowships ranked by your verified skill evidence.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="px-4 py-3 rounded-card bg-[#E9EDF6] border border-[#D6DDEC] text-left min-w-[110px]">
            <span className="text-[#53617B] block text-[10px] font-bold uppercase tracking-wider">
              Total Indexed
            </span>
            <span className="text-xl font-extrabold text-[#17213D]">
              {opportunities.length}
            </span>
          </div>
          <div className="px-4 py-3 rounded-card bg-[#DCFCE7] border border-[#86EFAC] text-left min-w-[110px]">
            <span className="text-[#166534] block text-[10px] font-bold uppercase tracking-wider">
              Best Match
            </span>
            <span className="text-xl font-extrabold text-[#166534]">
              {stats.bestMatchScore || (opportunities[0]?.matchPercentage ?? 93)}%
            </span>
          </div>
        </div>
      </div>

      {/* 2. Search & Filter Bar */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-4 sm:p-5 shadow-sm space-y-4 transition-colors">
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#53617B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search hackathons, internships, fellowships by title, organization or required skill..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#D6DDEC] bg-[#E9EDF6] text-sm text-[#17213D] placeholder:text-[#53617B]/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#657BFA]/30 focus:border-[#657BFA] transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-0.5 text-[#53617B] hover:text-[#17213D]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter controls row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-[#53617B] uppercase tracking-wider mr-1">
              Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#17213D] text-white shadow-xs font-semibold'
                    : 'bg-[#E9EDF6] text-[#53617B] hover:text-[#17213D] border border-[#D6DDEC]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            {/* Skill dropdown */}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-[#53617B] uppercase tracking-wider hidden sm:inline-block">
                Skill:
              </span>
              <select
                value={selectedSkill}
                onChange={(e) => setSelectedSkill(e.target.value)}
                className="px-2.5 py-1.5 rounded-md border border-[#D6DDEC] bg-[#E9EDF6] text-[#17213D] text-xs focus:outline-none focus:ring-2 focus:ring-[#657BFA]/30 cursor-pointer"
              >
                {skillFilters.map((s) => (
                  <option key={s} value={s} className="bg-white text-[#17213D]">
                    {s === 'All' ? 'All Skills' : s}
                  </option>
                ))}
              </select>
            </div>

            {/* Level dropdown */}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-[#53617B] uppercase tracking-wider hidden sm:inline-block">
                Level:
              </span>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-2.5 py-1.5 rounded-md border border-[#D6DDEC] bg-[#E9EDF6] text-[#17213D] text-xs focus:outline-none focus:ring-2 focus:ring-[#657BFA]/30 cursor-pointer"
              >
                {levelFilters.map((l) => (
                  <option key={l} value={l} className="bg-white text-[#17213D]">
                    {l === 'All' ? 'All Levels' : `${l}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Reset button if active filters */}
            {activeFiltersCount > 0 && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#657BFA] hover:text-[#5266E5] ml-1 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear ({activeFiltersCount})</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3. Opportunities List */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-56 rounded-card bg-white border border-[#D6DDEC] animate-pulse p-6 space-y-4"
            >
              <div className="flex justify-between items-center">
                <div className="h-4 bg-[#D6DDEC] rounded w-1/4" />
                <div className="h-6 bg-[#D6DDEC] rounded-full w-20" />
              </div>
              <div className="h-6 bg-[#D6DDEC] rounded w-3/4" />
              <div className="h-12 bg-[#E9EDF6] rounded" />
              <div className="flex gap-2 pt-2">
                <div className="h-5 bg-[#D6DDEC] rounded w-16" />
                <div className="h-5 bg-[#D6DDEC] rounded w-16" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredOpportunities.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="w-8 h-8 text-[#53617B]" />}
          title="No matching opportunities found"
          description="Try broadening your search query, clearing category or skill filters, or adding more skills to your profile to unlock new opportunities."
          actionText="Clear All Filters"
          onAction={handleResetFilters}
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
