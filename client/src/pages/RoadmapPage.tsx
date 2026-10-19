import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  Calendar,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Trophy,
  Users,
  Check,
  Clock,
  ExternalLink,
  Target
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card, { CardHeader, CardBody, CardFooter } from '../components/ui/Card';

interface RoadmapDay {
  day: number;
  title: string;
  focusSkill: string;
  duration: string;
  description: string;
  tasks: string[];
  type: 'learning' | 'practice' | 'project' | 'challenge' | 'peer_review';
  isCompleted: boolean;
}

const INITIAL_ROADMAP: RoadmapDay[] = [
  {
    day: 1,
    title: 'REST Architecture & HTTP Fundamentals',
    focusSkill: 'REST APIs',
    duration: '1.5 Hours',
    description: 'Understand client-server boundaries, statelessness, resources, URIs, and HTTP request anatomy.',
    tasks: [
      'Study HTTP/1.1 vs HTTP/2 protocol basics',
      'Analyze Request headers, body, query parameters, and URL path variables',
      'Review standard HTTP status codes: 200, 201, 400, 401, 404, 500',
    ],
    type: 'learning',
    isCompleted: true,
  },
  {
    day: 2,
    title: 'HTTP Methods & Payload Design',
    focusSkill: 'REST APIs',
    duration: '2 Hours',
    description: 'Master idempotent vs non-idempotent methods (GET, POST, PUT, PATCH, DELETE) and JSON formatting.',
    tasks: [
      'Write JSON schemas for student and opportunity resources',
      'Understand proper use of PUT (replace) vs PATCH (partial update)',
      'Inspect real-world public REST APIs with Postman / cURL',
    ],
    type: 'learning',
    isCompleted: true,
  },
  {
    day: 3,
    title: 'Build Express.js REST Endpoints',
    focusSkill: 'REST APIs & Node.js',
    duration: '2.5 Hours',
    description: 'Implement a working Node/Express backend with modular routers, controllers, and JSON responses.',
    tasks: [
      'Create Express server with CORS and express.json() middleware',
      'Implement GET /api/items, POST /api/items, and GET /api/items/:id',
      'Add error handling middleware returning formatted JSON errors',
    ],
    type: 'practice',
    isCompleted: false,
  },
  {
    day: 4,
    title: 'Connect React Frontend to REST API',
    focusSkill: 'React API Integration',
    duration: '2 Hours',
    description: 'Integrate your React components with the backend using fetch, async/await, and loading/error states.',
    tasks: [
      'Create custom useFetch or API client module in client/src/services/api.ts',
      'Handle pending state with loading skeletons',
      'Implement optimistic UI updates with error rollback',
    ],
    type: 'practice',
    isCompleted: false,
  },
  {
    day: 5,
    title: 'Mini Project: End-to-End Skill Tracker',
    focusSkill: 'Full-Stack Integration',
    duration: '3 Hours',
    description: 'Assemble an end-to-end full-stack feature combining React UI with persistent Express REST routes.',
    tasks: [
      'Build CRUD interface for student skill logging',
      'Implement client validation and server schema verification',
      'Push commit to GitHub with detailed README proof',
    ],
    type: 'project',
    isCompleted: false,
  },
  {
    day: 6,
    title: 'Timed REST API Coding Challenge',
    focusSkill: 'REST APIs',
    duration: '45 Minutes',
    description: 'Prove your ability under timed conditions to generate verified challenge evidence on your profile.',
    tasks: [
      'Complete the 45-minute BharatSkill REST API Challenge',
      'Pass 10 automated test suites verifying status codes and schema',
      'Unlock "Challenge Evidence" badge on profile',
    ],
    type: 'challenge',
    isCompleted: false,
  },
  {
    day: 7,
    title: 'Peer Code Review & Final Verification',
    focusSkill: 'Collaborative Quality',
    duration: '1 Hour',
    description: 'Pair with a community peer to review your implementation, exchange feedback, and complete your roadmap.',
    tasks: [
      'Submit PR to peer exchange for architecture review',
      'Receive mentor sign-off on API design',
      'Reach 92%+ Readiness for the National Web Innovation Hackathon',
    ],
    type: 'peer_review',
    isCompleted: false,
  },
];

export const RoadmapPage: React.FC = () => {
  const { user, awardCredits } = useUser();
  const navigate = useNavigate();
  const [days, setDays] = useState<RoadmapDay[]>(INITIAL_ROADMAP);
  const [readinessTicking, setReadinessTicking] = useState(false);

  const completedCount = days.filter((d) => d.isCompleted).length;
  const currentDay = days.find((d) => !d.isCompleted)?.day || 7;

  // Dynamic readiness based on completed days
  const baseReadiness = 84;
  const currentReadiness = Math.min(94, baseReadiness + completedCount * 2);

  const toggleDay = (dayNum: number) => {
    setDays((prev) =>
      prev.map((d) => {
        if (d.day === dayNum) {
          const nextVal = !d.isCompleted;
          if (nextVal) {
            setReadinessTicking(true);
            awardCredits(10, `Roadmap Day ${dayNum} Completed: ${d.focusSkill}`);
            setTimeout(() => setReadinessTicking(false), 800);
          }
          return { ...d, isCompleted: nextVal };
        }
        return d;
      })
    );
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in-up">
      {/* 1. Header */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#F3E8FF] text-[#6B21A8] border border-[#A18AF5]/30 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#A18AF5]" />
            <span>AI Accelerated Learning Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17213D]">
            Skill Gap & 7-Day Roadmap
          </h1>
          <p className="text-sm text-[#53617B] mt-1 max-w-xl">
            Targeted daily progression to close high-priority gaps and reach 90%+ opportunity readiness.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/opportunities')}
          >
            Back to Opportunities
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/challenges')}
            icon={<Trophy className="w-3.5 h-3.5" />}
          >
            Take Challenge
          </Button>
        </div>
      </div>

      {/* 2. Your Skill Gap Overview */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 shadow-sm space-y-6 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D6DDEC]">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#53617B] tracking-wider">
              Target Opportunity
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-[#17213D] mt-0.5">
              National Web Innovation Hackathon
            </h3>
            <p className="text-xs text-[#53617B] mt-0.5">
              National Innovation Network • Deadline: 24 Sep 2026
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div
              className={`p-3.5 rounded-card border transition-all duration-300 min-w-[130px] ${
                readinessTicking
                  ? 'bg-[#DCFCE7] border-[#86EFAC] scale-105 shadow-sm'
                  : 'bg-[#E9EDF6] border-[#D6DDEC]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#53617B] block text-[10px] font-bold uppercase tracking-wider">
                  Readiness
                </span>
                {readinessTicking && (
                  <span className="text-[10px] font-bold text-[#166534] animate-pulse">+2%</span>
                )}
              </div>
              <span className={`text-xl font-extrabold transition-colors ${readinessTicking ? 'text-[#166534]' : 'text-[#17213D]'}`}>
                {currentReadiness}%
              </span>
            </div>
            <div className="p-3.5 rounded-card bg-[#DCFCE7] border border-[#86EFAC] min-w-[110px]">
              <span className="text-[#166534] block text-[10px] font-bold uppercase tracking-wider">
                Target Goal
              </span>
              <span className="text-xl font-extrabold text-[#166534]">
                90%+
              </span>
            </div>
          </div>
        </div>

        {/* Readiness progress meter */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#53617B] font-medium">
              Roadmap Readiness Progression
            </span>
            <span className="font-bold text-[#17213D]">
              {completedCount} of {days.length} Days Finished ({currentReadiness}%)
            </span>
          </div>
          <div className="h-2.5 w-full bg-[#E9EDF6] rounded-full overflow-hidden border border-[#D6DDEC]">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(currentReadiness / 100) * 100}%` }}
            />
          </div>
        </div>

        {/* Missing Skills */}
        <div>
          <h4 className="text-[11px] font-bold text-[#53617B] uppercase tracking-wider mb-2.5">
            Diagnosed Skill Gaps & Focus Areas
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-card bg-[#FFFBEB] border border-[#FDE68A] text-[#17213D]">
              <div className="font-bold flex items-center gap-1.5 mb-1 text-[#17213D]">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>REST APIs</span>
              </div>
              <p className="text-[11px] text-[#92400E] leading-relaxed">
                Need demonstrated endpoint construction and HTTP response architecture.
              </p>
            </div>
            <div className="p-3.5 rounded-card bg-[#FFFBEB] border border-[#FDE68A] text-[#17213D]">
              <div className="font-bold flex items-center gap-1.5 mb-1 text-[#17213D]">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>React API Integration</span>
              </div>
              <p className="text-[11px] text-[#92400E] leading-relaxed">
                Custom hooks, state synchronization, and error handling.
              </p>
            </div>
            <div className="p-3.5 rounded-card bg-[#FFFBEB] border border-[#FDE68A] text-[#17213D]">
              <div className="font-bold flex items-center gap-1.5 mb-1 text-[#17213D]">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Backend Integration</span>
              </div>
              <p className="text-[11px] text-[#92400E] leading-relaxed">
                End-to-end full-stack wiring between client and server layers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. 7-Day Roadmap Progression */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#17213D]">
              7-Day Action Plan
            </h3>
            <p className="text-xs text-[#53617B]">
              Currently on: <strong className="text-[#657BFA] font-semibold">Day {currentDay} of 7</strong> ({completedCount} completed)
            </p>
          </div>
          <Badge variant="brand" size="sm">
            Day {currentDay} / 7
          </Badge>
        </div>

        {/* Daily Roadmap Timeline Cards */}
        <div className="space-y-3.5">
          {days.map((dayItem) => {
            const isCurrent = dayItem.day === currentDay && !dayItem.isCompleted;

            return (
              <div
                key={dayItem.day}
                className={`p-5 rounded-card border transition-all ${
                  dayItem.isCompleted
                    ? 'bg-[#DCFCE7]/40 border-[#86EFAC]'
                    : isCurrent
                    ? 'bg-white border-[#657BFA] shadow-md ring-1 ring-[#657BFA]/30'
                    : 'bg-white border-[#D6DDEC] shadow-sm'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <button
                      onClick={() => toggleDay(dayItem.day)}
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors cursor-pointer ${
                        dayItem.isCompleted
                          ? 'bg-emerald-600 text-white'
                          : 'border-2 border-[#D6DDEC] hover:border-[#657BFA] text-transparent'
                      }`}
                      title="Toggle day completion"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </button>

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-[#17213D]">
                          Day {dayItem.day}
                        </span>
                        <span className="text-[#D6DDEC]">•</span>
                        <span className="text-xs text-[#53617B]">{dayItem.duration}</span>
                        <span className="text-[#D6DDEC]">•</span>
                        <Badge
                          variant={
                            dayItem.type === 'challenge'
                              ? 'coral'
                              : dayItem.type === 'peer_review'
                              ? 'violet'
                              : 'brand'
                          }
                          size="sm"
                        >
                          {dayItem.focusSkill}
                        </Badge>
                      </div>

                      <h4 className="text-sm sm:text-base font-bold text-[#17213D]">
                        {dayItem.title}
                      </h4>
                      <p className="text-xs text-[#53617B] mt-1 leading-relaxed">
                        {dayItem.description}
                      </p>

                      {/* Daily action checklist */}
                      <ul className="mt-3 space-y-1.5 text-xs text-[#53617B]">
                        {dayItem.tasks.map((task, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#657BFA] shrink-0" />
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2 sm:self-start">
                    {dayItem.type === 'challenge' ? (
                      <Button
                        variant="coral"
                        size="sm"
                        onClick={() => navigate('/challenges')}
                        icon={<Trophy className="w-3.5 h-3.5" />}
                      >
                        Start Challenge
                      </Button>
                    ) : dayItem.type === 'peer_review' ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate('/peers')}
                        icon={<Users className="w-3.5 h-3.5" />}
                      >
                        Request Review
                      </Button>
                    ) : (
                      <Button
                        variant={dayItem.isCompleted ? 'outline' : 'primary'}
                        size="sm"
                        onClick={() => toggleDay(dayItem.day)}
                      >
                        {dayItem.isCompleted ? 'Mark Incomplete' : 'Complete Day'}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RoadmapPage;
