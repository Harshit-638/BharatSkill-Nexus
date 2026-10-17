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
  RefreshCw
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
        <div className="h-16 bg-white rounded-xl border border-slate-200 animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-44 bg-white rounded-xl border border-slate-200 animate-pulse md:col-span-1" />
          <div className="h-44 bg-white rounded-xl border border-slate-200 animate-pulse md:col-span-2" />
        </div>
      </div>
    );
  }

  const readinessScore = data?.stats?.readinessScore || 84;
  const readinessLabel = data?.stats?.readinessLabel || 'Strong Foundation';

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Header with Calm Overview */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in-up">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
            <span>Student Command Dashboard</span>
            <span>•</span>
            <span>{user?.careerGoal || 'Full-Stack Software Engineer'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {greeting()}, {user?.name?.split(' ')[0] || 'Harshit'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Your skill journey is moving forward. Here is where you stand and what needs your attention today.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/skills')}
            icon={<Layers className="w-3.5 h-3.5" />}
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

      {/* 2. The 4 Essential Questions in Clean Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in-up stagger-1">
        {/* Question 1: Where am I? (Skill Readiness) */}
        <div className="lg:col-span-4 flex flex-col">
          <Card className="flex-1 flex flex-col justify-between">
            <CardHeader
              title="Where Am I?"
              subtitle="Evidence-backed readiness across your current goals"
            />
            <CardBody className="space-y-4">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-slate-600">Readiness Level</span>
                  <Badge variant="success" size="sm" icon={<CheckCircle2 className="w-3 h-3" />}>
                    {readinessLabel}
                  </Badge>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-slate-900">{readinessScore}%</span>
                  <span className="text-xs text-slate-500">Target: 90%+ for Elite Match</span>
                </div>
                {/* Clean progress meter */}
                <div className="w-full bg-slate-200 h-2 rounded-full mt-3 overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${readinessScore}%` }}
                  />
                </div>
              </div>

              <div className="text-xs text-slate-600 space-y-2">
                <div className="flex items-center justify-between text-slate-500">
                  <span>Demonstrated Evidence</span>
                  <span className="font-semibold text-slate-900">4 Verified Items</span>
                </div>
                <div className="flex items-center justify-between text-slate-500">
                  <span>Opportunities Unlocked</span>
                  <span className="font-semibold text-slate-900">
                    {data?.stats?.unlockedOpportunitiesCount || 11} of {data?.stats?.totalOpportunitiesCount || 14}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-500">
                  <span>SkillCredits Available</span>
                  <span className="font-semibold text-slate-900">{skillCredits} Credits</span>
                </div>
              </div>
            </CardBody>
            <CardFooter>
              <Link
                to="/skills"
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
              >
                View Evidence Breakdown →
              </Link>
            </CardFooter>
          </Card>
        </div>

        {/* Question 2: What should I do next? (Next Best Action) */}
        <div className="lg:col-span-8 flex flex-col">
          <Card className="flex-1 flex flex-col justify-between border-l-4 border-l-blue-600">
            <CardHeader
              title="What Should I Do Next?"
              subtitle="Highest-leverage action to boost your opportunity readiness"
              action={
                <Badge variant="brand" size="sm">
                  +{data?.nextBestAction?.expectedReadinessGain || '8%'} Readiness
                </Badge>
              }
            />
            <CardBody className="space-y-4">
              <div>
                <h4 className="text-base font-bold text-slate-900">
                  {data?.nextBestAction?.title || 'Build & Connect a REST API to your React Client'}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {data?.nextBestAction?.description ||
                    'Closing your REST API gap will immediately unlock 3 top hackathons and internships. Complete the 45-minute REST API Challenge or follow Day 3 of your Roadmap.'}
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex flex-wrap items-center gap-4 text-xs">
                <div>
                  <span className="text-slate-500 block">Category</span>
                  <span className="font-semibold text-slate-900">
                    {data?.nextBestAction?.category || 'Skill Gap Closure'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Estimated Time</span>
                  <span className="font-semibold text-slate-900">
                    {data?.nextBestAction?.estimatedEffort || '45 Minutes'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Skills Impacted</span>
                  <span className="font-semibold text-slate-900">
                    {data?.nextBestAction?.skillsImpacted?.join(', ') || 'REST APIs, Express, React Hooks'}
                  </span>
                </div>
              </div>
            </CardBody>
            <CardFooter>
              <div className="text-xs text-slate-500 italic">
                Reason: {data?.nextBestAction?.rationale || 'Required by 80% of your targeted opportunities'}
              </div>
              <Button
                variant="primary"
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

      {/* Questions 3 & 4: Featured Opportunity & Your Skill Gaps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Question 3: Which opportunity matters? (ONE featured priority) */}
        <div className="lg:col-span-7 flex flex-col">
          <Card className="flex-1 flex flex-col justify-between">
            <CardHeader
              title="Which Opportunity Matters?"
              subtitle="Top recommendation matching your current verified skills"
              action={
                <Badge variant="success" size="md">
                  {featuredOpp.matchPercentage}% Match
                </Badge>
              }
            />
            <CardBody className="space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                  <span className="font-semibold text-slate-700">{featuredOpp.organization}</span>
                  <span>•</span>
                  <span>{featuredOpp.category}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-slate-600">
                    <Calendar className="w-3 h-3" />
                    Deadline: {featuredOpp.deadline}
                  </span>
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  {featuredOpp.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2">
                  {featuredOpp.description}
                </p>
              </div>

              {/* Skills matched & gap */}
              <div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Skills Assessment
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <SkillChip name="React" status="matched" compact />
                  <SkillChip name="DSA" status="matched" compact />
                  <SkillChip name="C++" status="matched" compact />
                  <SkillChip name="REST APIs" status="gap" compact />
                </div>
              </div>

              <div className="text-xs text-slate-500 p-2.5 rounded-lg bg-blue-50/60 border border-blue-100 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Why You Match:</strong> {featuredOpp.whyThisMatch.aiRecommendation}
                </span>
              </div>
            </CardBody>
            <CardFooter>
              <span className="text-xs font-semibold text-slate-900">
                Reward: {featuredOpp.stipendOrReward}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedOpportunity(featuredOpp)}
                >
                  View Match Details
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

        {/* Question 4: What skill am I missing? (Skill Gaps & 7-Day Roadmap link) */}
        <div className="lg:col-span-5 flex flex-col">
          <Card className="flex-1 flex flex-col justify-between">
            <CardHeader
              title="What Skill Am I Missing?"
              subtitle="Identified gaps preventing 90%+ match scores"
            />
            <CardBody className="space-y-4">
              <div className="space-y-2.5">
                {skillGaps.map((gap, i) => (
                  <div
                    key={gap}
                    className="p-3 rounded-lg bg-amber-50/60 border border-amber-200 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      <div>
                        <div className="font-semibold text-amber-950">{gap}</div>
                        <div className="text-[11px] text-amber-800/80">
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

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600">
                <span className="font-semibold text-slate-900 block mb-1">
                  Structured 7-Day Roadmap
                </span>
                Step-by-step guided daily actions from HTTP fundamentals to full React integration and peer review.
              </div>
            </CardBody>
            <CardFooter>
              <span className="text-xs text-slate-500">Curated by Skill Engine</span>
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

      {/* Signature Interactive 3D Skill Orbit Section (Section 18) */}
      <div className="animate-fade-in-up stagger-2">
        <SkillOrbit3D />
      </div>

      {/* 3. Continue Learning & Community Peer Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up stagger-3">
        {/* Continue Learning */}
        <Card>
          <CardHeader
            title="Continue Learning"
            subtitle="Modules directly connected to your active opportunities"
            action={
              <Link to="/learn" className="text-xs font-semibold text-blue-600 hover:underline">
                All Paths →
              </Link>
            }
          />
          <CardBody className="space-y-3">
            <div className="p-3 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h5 className="text-xs font-semibold text-slate-900 truncate">
                    Backend Fundamentals: REST & Express
                  </h5>
                  <p className="text-[11px] text-slate-500">Module 3 of 6 • Unlocks 3 Hackathons</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => navigate('/learn')}>
                Continue
              </Button>
            </div>

            <div className="p-3 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Trophy className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h5 className="text-xs font-semibold text-slate-900 truncate">
                    REST API Coding Challenge
                  </h5>
                  <p className="text-[11px] text-slate-500">45 min • High confidence evidence proof</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => navigate('/challenges')}>
                Start
              </Button>
            </div>
          </CardBody>
        </Card>

        {/* Community / Peer Actions */}
        <Card>
          <CardHeader
            title="Peer Exchange"
            subtitle="Close your skill gaps through 1-on-1 peer learning"
            action={
              <Link to="/peers" className="text-xs font-semibold text-blue-600 hover:underline">
                Find Peers →
              </Link>
            }
          />
          <CardBody className="space-y-3">
            <div className="p-3 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  P
                </div>
                <div className="min-w-0">
                  <h5 className="text-xs font-semibold text-slate-900 truncate">
                    Priya Patel • REST APIs & Express
                  </h5>
                  <p className="text-[11px] text-slate-500">Available Today • Rate: 10 Credits</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => navigate('/peers')}>
                Request Help
              </Button>
            </div>

            <div className="p-3 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-slate-800 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  R
                </div>
                <div className="min-w-0">
                  <h5 className="text-xs font-semibold text-slate-900 truncate">
                    Rahul Verma • React API Integration
                  </h5>
                  <p className="text-[11px] text-slate-500">4.9 Rating • 12 Reviews</p>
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
