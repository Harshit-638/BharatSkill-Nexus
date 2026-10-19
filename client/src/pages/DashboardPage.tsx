import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Users,
  Compass,
  Layers,
  Trophy,
  Calendar,
  Building2,
  Clock,
  ShieldCheck,
  RefreshCw,
  Coins,
  Zap,
  TrendingUp
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import { DashboardData, OpportunityMatchResult } from '../types/api';
import { fetchDashboardData } from '../services/api';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card, { CardHeader, CardBody, CardFooter } from '../components/ui/Card';
import SkillChip from '../components/ui/SkillChip';
import OpportunityDetailModal from '../components/opportunities/OpportunityDetailModal';
import SkillOrbit3D from '../components/3d/SkillOrbit3D';

export const DashboardPage: React.FC = () => {
  const { user, skillCredits } = useUser();
  const navigate = useNavigate();
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOpportunity, setSelectedOpportunity] = useState<OpportunityMatchResult | null>(null);

  useEffect(() => {
    setIsLoading(true);
    fetchDashboardData(user)
      .then((res) => {
        if (res.data) {
          setData(res.data);
        }
      })
      .catch((err) => {
        console.error('Failed to load dashboard:', err);
      })
      .finally(() => setIsLoading(false));
  }, [user]);

  // Featured opportunity (top match from real data)
  const featuredOpp: OpportunityMatchResult = data?.topOpportunities?.[0] || {
    id: 'opp_featured_hackathon',
    title: 'National Web Innovation Hackathon',
    organization: 'National Innovation Network',
    category: 'Hackathon',
    description: 'Build production-ready web applications with verifiable skill benchmarks and collaborative peer workflows.',
    fullDescription: 'The National Web Innovation Hackathon brings together students from premier institutions across India to build resilient developer tools, student credentialing apps, and web services.',
    requiredSkills: ['React', 'JavaScript', 'REST APIs', 'Node.js'],
    preferredSkills: ['TypeScript', 'Git/GitHub'],
    difficulty: 'Intermediate',
    experienceLevel: 'Intermediate',
    location: 'Remote (Pan-India)',
    deadline: '24 Sep 2026',
    stipendOrReward: '₹2,50,000 Prize Pool',
    spotsAvailable: 50,
    featured: true,
    trending: true,
    matchPercentage: 93,
    matchTier: 'Elite Match',
    isLocked: false,
    skillsAway: 1,
    whyThisMatch: {
      strongMatches: ['React', 'JavaScript', 'Git'],
      skillsToImprove: ['REST APIs', 'Node.js'],
      aiRecommendation: 'Your demonstrated React projects provide strong evidence for the frontend requirements. Practical REST API integration is your single highest-leverage gap.',
      scoreBreakdown: {
        skillMatchScore: 92,
        goalAlignmentScore: 95,
        interestFitScore: 90,
        experienceScore: 88,
      },
    },
  };

  const skillGaps = data?.analysis?.skillGaps?.length
    ? data.analysis.skillGaps.slice(0, 3)
    : ['REST APIs', 'React API Integration', 'Backend Integration'];

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  if (isLoading && !data) {
    return (
      <div className="space-y-6">
        <div className="h-20 bg-white rounded-card border border-[#D6DDEC] animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-56 bg-white rounded-card border border-[#D6DDEC] animate-pulse md:col-span-1" />
          <div className="h-56 bg-white rounded-card border border-[#D6DDEC] animate-pulse md:col-span-2" />
        </div>
      </div>
    );
  }

  const readinessScore = data?.stats?.readinessScore || 88;
  const readinessLabel = data?.stats?.readinessLabel || 'Opportunity Ready';

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Header with Personalized Welcome Section */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-sm transition-all animate-fade-in-up">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#657BFA] uppercase tracking-wider mb-1">
            <span>Student Command Dashboard</span>
            <span>•</span>
            <span className="text-[#53617B]">{user?.careerGoal || 'Full-Stack Software Engineer'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#17213D] tracking-tight">
            {greeting()}, {user?.name?.split(' ')[0] || 'Builder'} 👋
          </h2>
          <p className="text-xs sm:text-sm text-[#53617B] mt-1 leading-relaxed">
            Your skill graph is active. You have <strong className="text-[#17213D] font-semibold">{data?.stats?.unlockedOpportunitiesCount || 11} opportunities unlocked</strong> matching your verified evidence.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/skills')}
            icon={<Layers className="w-3.5 h-3.5 text-[#A18AF5]" />}
          >
            My Skills
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/opportunities')}
            icon={<ArrowRight className="w-3.5 h-3.5" />}
            iconPosition="right"
          >
            Explore Opportunities
          </Button>
        </div>
      </div>

      {/* 2. Overview Metrics & Next Action */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in-up stagger-1">
        
        {/* Metric 1: Where am I? (Skill Readiness) */}
        <div className="lg:col-span-4 flex flex-col">
          <Card className="flex-1 flex flex-col justify-between">
            <CardHeader
              title="Where Am I?"
              subtitle="Evidence-backed readiness across target goals"
            />
            <CardBody className="space-y-4">
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#D6DDEC]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-[#53617B]">Readiness Level</span>
                  <Badge variant="brand" size="sm" icon={<CheckCircle2 className="w-3 h-3" />}>
                    {readinessLabel}
                  </Badge>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-[#17213D]">{readinessScore}%</span>
                  <span className="text-xs text-[#53617B]">Target: 90%+ for Elite Match</span>
                </div>
                {/* Progress bar */}
                <div className="w-full bg-[#E9EDF6] h-2 rounded-full mt-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#657BFA] via-[#A18AF5] to-[#FF986B] h-full rounded-full transition-all duration-700"
                    style={{ width: `${readinessScore}%` }}
                  />
                </div>
              </div>

              <div className="text-xs space-y-2.5">
                <div className="flex items-center justify-between text-[#53617B]">
                  <span>Demonstrated Evidence Proofs</span>
                  <span className="font-semibold text-[#17213D]">4 Verified Artifacts</span>
                </div>
                <div className="flex items-center justify-between text-[#53617B]">
                  <span>Opportunities Unlocked</span>
                  <span className="font-semibold text-[#17213D]">
                    {data?.stats?.unlockedOpportunitiesCount || 11} of {data?.stats?.totalOpportunitiesCount || 14}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#53617B]">
                  <span>SkillCredits Reputation Balance</span>
                  <span className="font-bold text-[#FF986B]">{skillCredits} SC</span>
                </div>
              </div>
            </CardBody>
            <CardFooter>
              <Link
                to="/skills"
                className="text-xs font-semibold text-[#657BFA] hover:text-[#5266E5] inline-flex items-center gap-1"
              >
                <span>View Evidence Breakdown</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </CardFooter>
          </Card>
        </div>

        {/* Metric 2: What should I do next? (Next Best Action) */}
        <div className="lg:col-span-8 flex flex-col">
          <Card className="flex-1 flex flex-col justify-between border-l-4 border-l-[#657BFA]">
            <CardHeader
              title="What Should I Do Next?"
              subtitle="Highest-leverage action to boost your opportunity readiness"
              action={
                <Badge variant="coral" size="sm">
                  +{data?.nextBestAction?.expectedReadinessGain || '8%'} Readiness
                </Badge>
              }
            />
            <CardBody className="space-y-4">
              <div>
                <h4 className="text-base font-bold text-[#17213D]">
                  {data?.nextBestAction?.title || 'Build & Connect a REST API to your React Client'}
                </h4>
                <p className="text-xs sm:text-sm text-[#53617B] mt-1 leading-relaxed">
                  {data?.nextBestAction?.description ||
                    'Closing your REST API gap will immediately unlock 3 top hackathons and internships. Complete the 45-minute REST API Challenge or follow Day 3 of your Roadmap.'}
                </p>
              </div>

              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#D6DDEC] flex flex-wrap items-center gap-4 text-xs">
                <div>
                  <span className="text-[#53617B] block">Category</span>
                  <span className="font-semibold text-[#17213D]">
                    {data?.nextBestAction?.category || 'Skill Gap Closure'}
                  </span>
                </div>
                <div>
                  <span className="text-[#53617B] block">Estimated Effort</span>
                  <span className="font-semibold text-[#17213D]">
                    {data?.nextBestAction?.estimatedEffort || '45 Minutes'}
                  </span>
                </div>
                <div>
                  <span className="text-[#53617B] block">Skills Impacted</span>
                  <span className="font-semibold text-[#657BFA]">
                    {data?.nextBestAction?.skillsImpacted?.join(', ') || 'REST APIs, Express, React Hooks'}
                  </span>
                </div>
              </div>
            </CardBody>
            <CardFooter>
              <div className="text-xs text-[#53617B] italic">
                Reason: {data?.nextBestAction?.rationale || 'Required by 80% of your targeted opportunities'}
              </div>
              <Button
                variant="coral"
                size="sm"
                onClick={() => navigate(data?.nextBestAction?.targetRoute || '/challenges')}
                icon={<ArrowRight className="w-3.5 h-3.5" />}
                iconPosition="right"
              >
                {data?.nextBestAction?.ctaText || 'Start Challenge Now'}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>

      {/* 3. Featured Opportunity & Identified Skill Gaps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in-up stagger-2">
        {/* Featured Opportunity */}
        <div className="lg:col-span-7 flex flex-col">
          <Card className="flex-1 flex flex-col justify-between">
            <CardHeader
              title="Which Opportunity Matters?"
              subtitle="Top recommendation matching your current verified skills"
              action={
                <Badge variant="brand" size="md">
                  {featuredOpp.matchPercentage}% Match
                </Badge>
              }
            />
            <CardBody className="space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#53617B] mb-1">
                  <span className="font-semibold text-[#17213D]">{featuredOpp.organization}</span>
                  <span>•</span>
                  <span>{featuredOpp.category}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-[#53617B]">
                    <Calendar className="w-3 h-3 text-[#657BFA]" />
                    Deadline: {featuredOpp.deadline}
                  </span>
                </div>
                <h4 className="text-base font-bold text-[#17213D]">
                  {featuredOpp.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#53617B] mt-1 line-clamp-2 leading-relaxed">
                  {featuredOpp.description}
                </p>
              </div>

              {/* Skills matched & gap */}
              <div>
                <div className="text-[11px] font-semibold text-[#53617B] uppercase tracking-wider mb-2">
                  Skills Assessment
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <SkillChip name="React" status="matched" compact />
                  <SkillChip name="DSA" status="matched" compact />
                  <SkillChip name="C++" status="matched" compact />
                  <SkillChip name="REST APIs" status="gap" compact />
                </div>
              </div>

              <div className="text-xs p-3 rounded-xl bg-[#DDE2FF]/60 border border-[#657BFA]/30 text-[#17213D] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#657BFA] shrink-0 mt-0.5" />
                <span>
                  <strong>Why You Match:</strong> {featuredOpp.whyThisMatch.aiRecommendation}
                </span>
              </div>
            </CardBody>
            <CardFooter>
              <span className="text-xs font-bold text-[#FF986B]">
                Reward: {featuredOpp.stipendOrReward}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedOpportunity(featuredOpp)}
                >
                  View Details
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('/roadmap')}
                >
                  Prepare & Apply
                </Button>
              </div>
            </CardFooter>
          </Card>
        </div>

        {/* Identified Skill Gaps */}
        <div className="lg:col-span-5 flex flex-col">
          <Card className="flex-1 flex flex-col justify-between">
            <CardHeader
              title="What Skill Am I Missing?"
              subtitle="Prioritized gaps preventing 90%+ match scores"
            />
            <CardBody className="space-y-4">
              <div className="space-y-2.5">
                {skillGaps.map((gap, i) => (
                  <div
                    key={gap}
                    className="p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] flex items-center justify-between text-xs transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      <div>
                        <div className="font-semibold text-[#17213D]">{gap}</div>
                        <div className="text-[11px] text-[#92400E]">
                          {i === 0 ? 'High Impact Gap • 7-Day Roadmap Ready' : 'Secondary Competency'}
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-[11px] py-1 px-2.5 bg-white"
                      onClick={() => navigate('/roadmap')}
                    >
                      Close Gap
                    </Button>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#D6DDEC] text-xs text-[#53617B]">
                <span className="font-semibold text-[#17213D] block mb-1">
                  Structured 7-Day Roadmap
                </span>
                Step-by-step guided daily actions from HTTP fundamentals to full React integration and peer review.
              </div>
            </CardBody>
            <CardFooter>
              <span className="text-xs text-[#53617B]">Curated by Skill Engine</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/roadmap')}
                icon={<ArrowRight className="w-3.5 h-3.5" />}
                iconPosition="right"
              >
                View 7-Day Roadmap
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>

      {/* Signature Interactive 3D Skill Orbit Section */}
      <div className="animate-fade-in-up stagger-3">
        <SkillOrbit3D />
      </div>

      {/* 4. Continue Learning & Peer Exchange Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up stagger-4">
        {/* Continue Learning */}
        <Card>
          <CardHeader
            title="Continue Learning"
            subtitle="Curricula directly connected to your active opportunities"
            action={
              <Link to="/learn" className="text-xs font-semibold text-[#657BFA] hover:underline">
                All Paths →
              </Link>
            }
          />
          <CardBody className="space-y-3">
            <div className="p-3.5 rounded-xl border border-[#D6DDEC] hover:border-[#657BFA]/40 bg-white transition-colors flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#DDE2FF] text-[#657BFA] flex items-center justify-center shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h5 className="text-xs font-semibold text-[#17213D] truncate">
                    Backend Fundamentals: REST & Express
                  </h5>
                  <p className="text-[11px] text-[#53617B]">Module 3 of 6 • Unlocks 3 Hackathons</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => navigate('/learn')}>
                Continue
              </Button>
            </div>

            <div className="p-3.5 rounded-xl border border-[#D6DDEC] hover:border-[#A18AF5]/40 bg-white transition-colors flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#F3E8FF] text-[#A18AF5] flex items-center justify-center shrink-0">
                  <Trophy className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h5 className="text-xs font-semibold text-[#17213D] truncate">
                    REST API Coding Challenge
                  </h5>
                  <p className="text-[11px] text-[#53617B]">45 min • High confidence evidence proof</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => navigate('/challenges')}>
                Start
              </Button>
            </div>
          </CardBody>
        </Card>

        {/* Peer Exchange */}
        <Card>
          <CardHeader
            title="Peer Skill Exchange"
            subtitle="Close your skill gaps through 1-on-1 peer mentorship"
            action={
              <Link to="/peers" className="text-xs font-semibold text-[#657BFA] hover:underline">
                Find Peers →
              </Link>
            }
          />
          <CardBody className="space-y-3">
            <div className="p-3.5 rounded-xl border border-[#D6DDEC] hover:border-[#657BFA]/40 bg-white transition-colors flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#657BFA] to-[#A18AF5] text-white font-bold text-xs flex items-center justify-center shrink-0">
                  PS
                </div>
                <div className="min-w-0">
                  <h5 className="text-xs font-semibold text-[#17213D] truncate">
                    Priya Sharma • Multi-Agent Systems
                  </h5>
                  <p className="text-[11px] text-[#53617B]">Available Today • Rate: 40 Credits</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => navigate('/peers')}>
                Request Help
              </Button>
            </div>

            <div className="p-3.5 rounded-xl border border-[#D6DDEC] hover:border-[#FF986B]/40 bg-white transition-colors flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#FFF3ED] text-[#FF986B] font-bold text-xs flex items-center justify-center shrink-0">
                  AP
                </div>
                <div className="min-w-0">
                  <h5 className="text-xs font-semibold text-[#17213D] truncate">
                    Aarav Patel • React 19 State Architecture
                  </h5>
                  <p className="text-[11px] text-[#53617B]">4.9 Rating • 38 Reviews</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => navigate('/peers')}>
                Book Session
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Opportunity Detail Modal if triggered */}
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

export default DashboardPage;
