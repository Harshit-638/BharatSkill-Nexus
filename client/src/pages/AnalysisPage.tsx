import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Bot, 
  Sparkles, 
  CheckCircle2, 
  Loader2, 
  ArrowRight, 
  ArrowLeft, 
  RefreshCw, 
  Target, 
  Layers, 
  TrendingUp, 
  Check, 
  Zap, 
  Briefcase, 
  Calendar, 
  Award,
  Terminal,
  Activity,
  Cpu,
  ChevronRight
} from 'lucide-react';
import { UserProfile, AgentAnalysisReport } from '../types/api';
import { runAgentAnalysis, fetchAgentAnalysis } from '../services/api';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const PIPELINE_STEPS = [
  'Loading Skill Identity',
  'Understanding Career Intent',
  'Mapping Existing Skills',
  'Detecting Skill Gaps',
  'Evaluating Opportunity Readiness',
  'Constructing Personalized Growth Path'
];

export const AnalysisPage: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [report, setReport] = useState<AgentAnalysisReport | null>(null);
  const [isExecuting, setIsExecuting] = useState(true);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Execute Agent Analysis Pipeline with staggered visual execution
  const executePipeline = useCallback(async (userProfile: UserProfile) => {
    setIsExecuting(true);
    setErrorMessage(null);
    setActiveStepIndex(0);

    // Stagger through the 6 execution logs
    const interval = setInterval(() => {
      setActiveStepIndex(prev => {
        if (prev < PIPELINE_STEPS.length - 1) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 380);

    try {
      const response = await runAgentAnalysis(userProfile);
      if (response.data) {
        // Allow the visual steps to complete smoothly
        setTimeout(() => {
          clearInterval(interval);
          setActiveStepIndex(PIPELINE_STEPS.length);
          setReport(response.data!);
          localStorage.setItem(`bsn_analysis_${userProfile.id}`, JSON.stringify(response.data));
          setIsExecuting(false);
        }, 1800);
      } else {
        throw new Error('Analysis completed but no data returned.');
      }
    } catch (err: any) {
      clearInterval(interval);
      console.error('Agent analysis error:', err);
      setErrorMessage(err?.message || 'Agent analysis engine encountered an issue.');
      setIsExecuting(false);
    }
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('bsn_user_profile');
    if (!saved) {
      navigate('/onboarding');
      return;
    }

    try {
      const parsedProfile = JSON.parse(saved) as UserProfile;
      setProfile(parsedProfile);

      // Check if existing analysis exists in cache
      const cached = localStorage.getItem(`bsn_analysis_${parsedProfile.id}`);
      if (cached) {
        try {
          const cachedReport = JSON.parse(cached) as AgentAnalysisReport;
          setReport(cachedReport);
          setIsExecuting(false);
          return;
        } catch (e) {
          // ignore cache parse error
        }
      }

      // If no cached analysis or first time, run pipeline
      executePipeline(parsedProfile);
    } catch (e) {
      console.error('Failed to parse user profile:', e);
      navigate('/onboarding');
    }
  }, [navigate, executePipeline]);

  // Readiness Score Badge styling
  const getReadinessBadge = (label?: string) => {
    switch (label) {
      case 'Highly Prepared':
        return 'bg-[#DCFCE7] border-[#86EFAC] text-[#166534]';
      case 'Opportunity Ready':
        return 'bg-[#DDE2FF] border-[#657BFA]/30 text-[#17213D]';
      case 'Growing':
        return 'bg-[#FEF3C7] border-[#FDE68A] text-[#92400E]';
      default:
        return 'bg-[#F3E8FF] border-[#A18AF5]/30 text-[#6B21A8]';
    }
  };

  // Readiness SVG circular progress
  const score = report?.readinessScore || 75;
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative animate-fade-in-up">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#D6DDEC]">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#DDE2FF] border border-[#657BFA]/30 text-[#17213D] text-xs font-semibold uppercase tracking-wider mb-2">
            <Bot className="w-3.5 h-3.5 text-[#657BFA]" />
            <span>Autonomous Intelligence Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17213D] tracking-tight">
            Growth Intelligence Report
          </h1>
          <p className="text-sm text-[#53617B] mt-1 max-w-xl">
            Autonomous career intelligence diagnosing skill gaps and generating high-fit opportunity paths.
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <Link
            to="/profile"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-white hover:bg-[#E9EDF6] text-[#17213D] border border-[#D6DDEC] text-xs font-semibold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#53617B]" />
            <span>My Profile</span>
          </Link>

          {profile && !isExecuting && (
            <button
              onClick={() => executePipeline(profile)}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-[#DDE2FF] hover:bg-[#C8D1FF] text-[#17213D] border border-[#657BFA]/40 text-xs font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#657BFA]" />
              <span>Re-run Analysis</span>
            </button>
          )}
        </div>
      </div>

      {/* ================= AGENT EXECUTION PIPELINE (WHEN RUNNING) ================= */}
      {isExecuting && (
        <div className="max-w-2xl mx-auto py-12 px-4 animate-fade-in-up">
          <div className="bg-white border border-[#D6DDEC] rounded-card p-7 sm:p-9 shadow-lg relative overflow-hidden transition-colors">
            
            <div className="flex items-center space-x-3.5 mb-6 pb-4 border-b border-[#D6DDEC]">
              <div className="p-3 rounded-card bg-[#DDE2FF] border border-[#657BFA]/30 text-[#657BFA] animate-pulse">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#17213D]">Agent Execution in Progress</h3>
                <p className="text-xs text-[#53617B]">Synthesizing skill graph & target vectors for {profile?.name}...</p>
              </div>
            </div>

            {/* Staggered Execution Activity Logs */}
            <div className="space-y-3 font-mono text-xs">
              {PIPELINE_STEPS.map((stepName, idx) => {
                const isPassed = activeStepIndex > idx;
                const isCurrent = activeStepIndex === idx;

                return (
                  <div
                    key={stepName}
                    className={`flex items-center justify-between p-3.5 rounded-lg border transition-all duration-300 ${
                      isPassed
                        ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#166534]'
                        : isCurrent
                          ? 'bg-[#DDE2FF] border-[#657BFA]/40 text-[#17213D] shadow-sm'
                          : 'bg-[#F8FAFC] border-[#D6DDEC] text-[#53617B] opacity-70'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {isPassed ? (
                        <CheckCircle2 className="w-4 h-4 text-[#166534] flex-shrink-0" />
                      ) : isCurrent ? (
                        <Loader2 className="w-4 h-4 text-[#657BFA] animate-spin flex-shrink-0" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-[#D6DDEC] flex-shrink-0" />
                      )}
                      <span className="font-medium">{stepName}</span>
                    </div>

                    <span className="text-[10px] uppercase tracking-wider font-bold">
                      {isPassed ? 'Completed' : isCurrent ? 'Processing...' : 'Queued'}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-[#D6DDEC] text-center">
              <span className="text-[11px] text-[#53617B]">
                Evaluating candidate eligibility against 4 ecosystem opportunity benchmarks...
              </span>
            </div>

          </div>
        </div>
      )}

      {/* ================= ERROR STATE ================= */}
      {errorMessage && !isExecuting && (
        <div className="max-w-2xl mx-auto p-6 rounded-card bg-rose-50 border border-rose-300 text-center space-y-4">
          <p className="text-sm text-rose-800">{errorMessage}</p>
          {profile && (
            <button
              onClick={() => executePipeline(profile)}
              className="px-5 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer"
            >
              Retry Agent Pipeline
            </button>
          )}
        </div>
      )}

      {/* ================= COMPLETED REPORT DASHBOARD ================= */}
      {!isExecuting && report && (
        <div className="space-y-8 animate-fade-in-up">
          
          {/* 1. EXECUTIVE SUMMARY & READINESS SCORE BANNER */}
          <div className="bg-white border border-[#D6DDEC] rounded-card p-6 sm:p-8 shadow-sm relative overflow-hidden transition-colors">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* Left Summary Text */}
              <div className="lg:col-span-8 space-y-3.5">
                <div className="flex items-center space-x-2.5">
                  <span className={`px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider ${getReadinessBadge(report.readinessLabel)}`}>
                    {report.readinessLabel}
                  </span>
                  <span className="text-xs text-[#53617B] font-mono">
                    Analyzed on {new Date(report.analyzedAt).toLocaleDateString()}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17213D] tracking-tight">
                  Strategic Profile Assessment
                </h2>

                <p className="text-sm sm:text-base text-[#53617B] leading-relaxed font-normal">
                  {report.summary}
                </p>

                <div className="flex flex-wrap gap-2.5 pt-2 text-xs">
                  <div className="flex items-center space-x-1.5 bg-[#F8FAFC] border border-[#D6DDEC] px-3 py-1.5 rounded-lg">
                    <Target className="w-3.5 h-3.5 text-[#FF986B]" />
                    <span className="text-[#53617B]">Target: <strong className="text-[#17213D]">{profile?.careerGoal}</strong></span>
                  </div>
                  <div className="flex items-center space-x-1.5 bg-[#F8FAFC] border border-[#D6DDEC] px-3 py-1.5 rounded-lg">
                    <Layers className="w-3.5 h-3.5 text-[#657BFA]" />
                    <span className="text-[#53617B]">Domain: <strong className="text-[#17213D]">{profile?.interests.join(' & ')}</strong></span>
                  </div>
                </div>
              </div>

              {/* Right Circular Gauge */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center p-5 bg-[#F8FAFC] rounded-card border border-[#D6DDEC]">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r={radius}
                      className="stroke-[#D6DDEC]"
                      strokeWidth="10"
                      fill="transparent"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r={radius}
                      className="stroke-[#657BFA] transition-all duration-1000 ease-out"
                      strokeWidth="10"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      fill="transparent"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-3xl font-extrabold text-[#17213D]">{score}%</span>
                    <span className="text-[9px] uppercase tracking-wider text-[#53617B] font-bold">Readiness</span>
                  </div>
                </div>

                <span className="text-xs font-semibold text-[#17213D] mt-2.5">Opportunity Readiness</span>
                <span className="text-[11px] text-[#53617B]">Benchmark Match Rating</span>
              </div>

            </div>
          </div>

          {/* Strategic Roadmap Banner */}
          <div className="p-5 sm:p-6 rounded-card bg-white border border-[#D6DDEC] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm transition-colors">
            <div className="flex items-center space-x-3.5">
              <div className="p-3 rounded-card bg-[#DDE2FF] text-[#657BFA] border border-[#657BFA]/30 flex-shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#657BFA] uppercase tracking-wider font-mono">
                  Personalized Roadmap
                </span>
                <h3 className="text-sm sm:text-base font-bold text-[#17213D]">
                  Close High-Leverage Skill Bottlenecks
                </h3>
                <p className="text-xs text-[#53617B]">
                  Follow a structured milestone plan to close missing gaps and qualify for verified opportunities.
                </p>
              </div>
            </div>
            <Link
              to="/roadmap"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-[#657BFA] hover:bg-[#5266E5] text-white font-bold text-xs shadow-sm transition-all flex-shrink-0"
            >
              <span>View 7-Day Roadmap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 2. SKILL GAP ANALYSIS MATRIX (3 CATEGORIES) */}
          <div className="bg-white border border-[#D6DDEC] rounded-card p-6 sm:p-8 shadow-sm transition-colors">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#D6DDEC]">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-lg bg-[#F3E8FF] text-[#A18AF5]">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#17213D]">Skill Gap Analysis Matrix</h3>
                  <p className="text-xs text-[#53617B]">Detailed categorization against target role requirements</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              {/* STRENGTHS */}
              <div className="p-5 rounded-card bg-[#F8FAFC] border border-[#86EFAC] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#166534] uppercase tracking-wider flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Strengths</span>
                    </span>
                    <span className="text-[10px] font-mono bg-[#DCFCE7] text-[#166534] px-2 py-0.5 rounded-full border border-[#86EFAC]">
                      {report.strengths.length} Verified
                    </span>
                  </div>
                  <p className="text-[11px] text-[#53617B] mb-4 leading-normal">
                    Skills you already possess that provide immediate leverage in your target domain.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {report.strengths.map(s => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-xs font-semibold"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-[#D6DDEC] text-[10px] text-[#53617B]">
                  Active in candidate matching
                </div>
              </div>

              {/* GROWING AREAS */}
              <div className="p-5 rounded-card bg-[#F8FAFC] border border-[#FDE68A] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#92400E] uppercase tracking-wider flex items-center space-x-1.5">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>Growing Areas</span>
                    </span>
                    <span className="text-[10px] font-mono bg-[#FEF3C7] text-[#92400E] px-2 py-0.5 rounded-full border border-[#FDE68A]">
                      {report.growingAreas.length || report.strengths.length} Active
                    </span>
                  </div>
                  <p className="text-[11px] text-[#53617B] mb-4 leading-normal">
                    Adjacent skills and foundational competencies ready for practical project scaling.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(report.growingAreas.length > 0 ? report.growingAreas : report.strengths.slice(0, 2)).map(s => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] text-xs font-semibold"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-[#D6DDEC] text-[10px] text-[#53617B]">
                  Reinforce with peer pair-building
                </div>
              </div>

              {/* SKILL GAPS */}
              <div className="p-5 rounded-card bg-[#F8FAFC] border border-[#657BFA]/40 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#17213D] uppercase tracking-wider flex items-center space-x-1.5">
                      <Target className="w-3.5 h-3.5 text-[#657BFA]" />
                      <span>Skill Gaps</span>
                    </span>
                    <span className="text-[10px] font-mono bg-[#DDE2FF] text-[#17213D] px-2 py-0.5 rounded-full border border-[#657BFA]/30">
                      {report.recommendedSkills.length} High Priority
                    </span>
                  </div>
                  <p className="text-[11px] text-[#53617B] mb-4 leading-normal">
                    High-impact missing requirements to master to unlock maximum fit for your target opportunities.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {report.recommendedSkills.map(s => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md bg-[#DDE2FF] border border-[#657BFA]/30 text-[#17213D] text-xs font-semibold shadow-xs"
                      >
                        + {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-[#D6DDEC] text-[10px] text-[#53617B]">
                  Integrated into Growth Roadmap below
                </div>
              </div>

            </div>
          </div>

          {/* 3. PERSONALIZED 4-PHASE GROWTH ROADMAP */}
          <div className="bg-white border border-[#D6DDEC] rounded-card p-6 sm:p-8 shadow-sm transition-colors">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#D6DDEC]">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-lg bg-[#DDE2FF] text-[#657BFA]">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#17213D]">Personalized Growth Roadmap</h3>
                  <p className="text-xs text-[#53617B]">4-phase actionable blueprint to reach target readiness</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {report.growthRoadmap.map((phase) => (
                <div
                  key={phase.phase}
                  className="p-5 rounded-card bg-[#F8FAFC] border border-[#D6DDEC] flex flex-col justify-between hover:border-[#657BFA]/50 transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono font-bold text-[#17213D] bg-[#DDE2FF] px-2 py-0.5 rounded-md border border-[#657BFA]/20">
                        {phase.phase}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-[#17213D] mb-1">
                      {phase.title}
                    </h4>
                    <p className="text-xs text-[#53617B] font-medium mb-3">
                      {phase.subtitle}
                    </p>

                    <p className="text-xs text-[#53617B] leading-relaxed mb-4 pb-3 border-b border-[#D6DDEC]">
                      {phase.description}
                    </p>

                    {/* Actionable items */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-[#53617B] uppercase tracking-wider block">
                        Action Checklist:
                      </span>
                      {phase.actions.map((act, i) => (
                        <div key={i} className="flex items-start space-x-2 text-[11px] text-[#17213D]">
                          <Check className="w-3.5 h-3.5 text-[#657BFA] flex-shrink-0 mt-0.5" />
                          <span>{act}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#D6DDEC] flex items-center justify-between text-[10px] text-[#53617B]">
                    <span>Autonomous Roadmap</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#53617B]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. OPPORTUNITY MATCHES PREVIEW */}
          <div className="bg-white border border-[#D6DDEC] rounded-card p-6 sm:p-8 shadow-sm transition-colors">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#D6DDEC]">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-lg bg-[#DCFCE7] text-[#166534]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#17213D]">Opportunities You Could Unlock</h3>
                  <p className="text-xs text-[#53617B]">Ecosystem opportunities dynamically matched to your skill graph</p>
                </div>
              </div>
              <span className="text-xs text-[#53617B] font-mono">
                {report.opportunityMatches.length} Matches Found
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {report.opportunityMatches.map((opp) => (
                <div
                  key={opp.id}
                  className="p-5 rounded-card bg-[#F8FAFC] border border-[#D6DDEC] hover:border-[#657BFA]/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <span className="text-[11px] font-semibold text-[#17213D] bg-[#DDE2FF] px-2 py-0.5 rounded-md border border-[#657BFA]/20">
                          {opp.category}
                        </span>
                        <h4 className="text-base font-bold text-[#17213D] mt-1.5">
                          {opp.title}
                        </h4>
                      </div>

                      <div className="flex flex-col items-end">
                        <span className="text-base font-extrabold text-[#166534] font-mono">
                          {opp.matchPercentage}%
                        </span>
                        <span className="text-[9px] uppercase tracking-wider text-[#53617B] font-bold">
                          Fit Match
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-[#53617B] mb-3.5">
                      {opp.fitReason}
                    </p>

                    {opp.stipendOrReward && (
                      <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#D6DDEC] text-xs text-[#FF986B] font-semibold mb-3">
                        <Award className="w-3.5 h-3.5 text-[#FF986B]" />
                        <span>{opp.stipendOrReward}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {opp.requiredSkills.map((sk: string) => (
                        <span
                          key={sk}
                          className="px-2.5 py-0.5 rounded-md bg-white border border-[#D6DDEC] text-[#53617B] text-[11px]"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#D6DDEC] flex items-center justify-between text-xs text-[#53617B]">
                    <span>Full application unlocks in Marketplace</span>
                    <span className="text-[#657BFA] font-medium">Previewed</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

export default AnalysisPage;
