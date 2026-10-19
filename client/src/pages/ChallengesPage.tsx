import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Trophy,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Filter,
  Play,
  ArrowRight,
  Code2,
  Sparkles,
  Check,
  X,
  Terminal,
  Zap
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card, { CardHeader, CardBody, CardFooter } from '../components/ui/Card';
import Modal from '../components/ui/Modal';

interface Challenge {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  skills: string[];
  type: 'Coding' | 'Debugging' | 'Architecture' | 'Full-Stack';
  potentialEvidence: 'High confidence' | 'Medium confidence' | 'Foundational';
  description: string;
  starterTask: string;
  tests: { name: string; status: 'passed' | 'failed' | 'pending' }[];
  isCompleted?: boolean;
}

const CHALLENGES_LIST: Challenge[] = [
  {
    id: 'chal_rest_api',
    title: 'REST API & Express Routing Challenge',
    difficulty: 'Intermediate',
    duration: '45 min',
    skills: ['REST APIs', 'Node.js', 'HTTP'],
    type: 'Coding',
    potentialEvidence: 'Medium confidence',
    description: 'Construct a RESTful Express router managing student profiles with schema validation, correct status codes (200, 201, 400, 404), and error middleware.',
    starterTask: 'Implement GET /api/students, POST /api/students with validation, and GET /api/students/:id with 404 handling.',
    tests: [
      { name: 'GET /api/students returns 200 array', status: 'passed' },
      { name: 'POST /api/students with valid payload returns 201', status: 'passed' },
      { name: 'POST with missing fields returns 400 Bad Request', status: 'passed' },
      { name: 'GET /api/students/:id with nonexistent ID returns 404', status: 'passed' },
      { name: 'CORS and express.json middleware applied', status: 'passed' },
    ],
  },
  {
    id: 'chal_react_state',
    title: 'React Complex State & Optimistic UI Sprint',
    difficulty: 'Intermediate',
    duration: '30 min',
    skills: ['React', 'JavaScript', 'State Management'],
    type: 'Coding',
    potentialEvidence: 'High confidence',
    description: 'Implement a multi-step form with draft recovery in localStorage and optimistic updates with graceful network rollback.',
    starterTask: 'Assemble custom useDraftForm hook managing sync state and undo history.',
    tests: [
      { name: 'State updates optimistically without UI flash', status: 'passed' },
      { name: 'Network rejection triggers rollback state', status: 'passed' },
      { name: 'Draft persists across reloads via localStorage', status: 'passed' },
    ],
  },
  {
    id: 'chal_dsa_graph',
    title: 'Graph Traversal & Shortest Path Benchmark',
    difficulty: 'Advanced',
    duration: '60 min',
    skills: ['DSA', 'C++', 'Algorithms'],
    type: 'Coding',
    potentialEvidence: 'High confidence',
    description: 'Solve shortest route between skills in a dependency ontology using Dijkstra / BFS under strict time complexity constraints.',
    starterTask: 'Optimize graph representation with adjacency list and min-heap priority queue.',
    tests: [
      { name: 'Passes standard directed acyclic graph case', status: 'passed' },
      { name: 'Detects cycles and throws invalid hierarchy', status: 'passed' },
      { name: 'Execution completes in under 12ms for 50,000 nodes', status: 'passed' },
    ],
  },
  {
    id: 'chal_tailwind_layout',
    title: 'Accessible Responsive Dashboard Layout',
    difficulty: 'Beginner',
    duration: '25 min',
    skills: ['Tailwind CSS', 'UI/UX', 'Accessibility'],
    type: 'Architecture',
    potentialEvidence: 'Medium confidence',
    description: 'Structure an accessible 3-column dashboard using semantic tags, keyboard focus rings, and responsive drawer navigation.',
    starterTask: 'Build responsive sidebar collapsing smoothly on mobile with proper ARIA attributes.',
    tests: [
      { name: 'Semantic <aside>, <main>, <header> elements used', status: 'passed' },
      { name: 'WCAG 2.1 AA color contrast compliance verified', status: 'passed' },
      { name: 'Mobile drawer traps keyboard focus when open', status: 'passed' },
    ],
  },
  {
    id: 'chal_git_rebase',
    title: 'Git Merge Conflict & Rebase Troubleshooting',
    difficulty: 'Intermediate',
    duration: '20 min',
    skills: ['Git', 'GitHub'],
    type: 'Debugging',
    potentialEvidence: 'Foundational',
    description: 'Resolve a 3-way merge conflict on a release branch, squash commits, and maintain linear commit histories.',
    starterTask: 'Execute interactive rebase to squash 5 WIP commits into 1 semantic commit.',
    tests: [
      { name: 'Linear git log preserved without extraneous merge commits', status: 'passed' },
      { name: 'Commit message matches Conventional Commits standard', status: 'passed' },
    ],
  },
];

export const ChallengesPage: React.FC = () => {
  const { awardCredits } = useUser();
  const navigate = useNavigate();

  const [challenges, setChallenges] = useState<Challenge[]>(CHALLENGES_LIST);
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState('All');
  const [activeChallenge, setActiveChallenge] = useState<Challenge | null>(null);

  const [isRunningTests, setIsRunningTests] = useState(false);
  const [testResults, setTestResults] = useState<boolean | null>(null);
  const [evidenceAdded, setEvidenceAdded] = useState(false);

  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const skillFilters = ['All', 'REST APIs', 'React', 'DSA', 'Tailwind CSS', 'Git'];

  const filteredChallenges = challenges.filter((c) => {
    if (selectedDifficulty !== 'All' && c.difficulty !== selectedDifficulty) return false;
    if (selectedSkill !== 'All' && !c.skills.includes(selectedSkill)) return false;
    return true;
  });

  const startChallenge = (chal: Challenge) => {
    setActiveChallenge(chal);
    setIsRunningTests(false);
    setTestResults(null);
    setEvidenceAdded(false);
  };

  const runTestSuites = () => {
    setIsRunningTests(true);
    setTimeout(() => {
      setIsRunningTests(false);
      setTestResults(true);
      setEvidenceAdded(true);
      awardCredits(15, `Completed ${activeChallenge?.title || 'Challenge'}`);
    }, 800);
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in-up">
      {/* 1. Header */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FFF3ED] text-[#FF986B] border border-[#FF986B]/30 mb-2">
            <Trophy className="w-3.5 h-3.5 text-[#FF986B]" />
            <span>Hands-on Skill Verification</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17213D]">
            Developer Challenges
          </h1>
          <p className="text-sm text-[#53617B] mt-1 max-w-xl">
            Prove what you can build. Complete hands-on benchmarks to add machine-verifiable evidence and earn SkillCredits.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/skills')}
          >
            My Skills
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/opportunities')}
          >
            Match Opportunities
          </Button>
        </div>
      </div>

      {/* 2. Filter Bar */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs transition-colors">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-[#53617B] uppercase tracking-wider mr-1">
            Difficulty:
          </span>
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDifficulty(d)}
              className={`px-3 py-1.5 rounded-md font-medium text-xs transition-all ${
                selectedDifficulty === d
                  ? 'bg-[#17213D] text-white shadow-xs font-semibold'
                  : 'bg-[#E9EDF6] text-[#53617B] hover:text-[#17213D] border border-[#D6DDEC]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 ml-auto">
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
      </div>

      {/* 3. Challenge Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredChallenges.map((chal) => (
          <Card key={chal.id} hoverable onClick={() => startChallenge(chal)} className="flex flex-col justify-between group">
            <CardBody className="p-5 sm:p-6 space-y-3.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#53617B] mb-1">
                    <span className="font-semibold text-[#17213D]">{chal.type}</span>
                    <span className="text-[#D6DDEC]">•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#53617B]" />
                      {chal.duration}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#17213D] leading-snug group-hover:text-[#657BFA] transition-colors">
                    {chal.title}
                  </h3>
                </div>

                <Badge
                  variant={
                    chal.difficulty === 'Beginner'
                      ? 'success'
                      : chal.difficulty === 'Intermediate'
                      ? 'brand'
                      : 'coral'
                  }
                  size="sm"
                >
                  {chal.difficulty}
                </Badge>
              </div>

              <p className="text-xs text-[#53617B] line-clamp-2 leading-relaxed">
                {chal.description}
              </p>

              {/* Skills tested */}
              <div>
                <div className="text-[11px] font-bold text-[#53617B] uppercase tracking-wider mb-1.5">
                  Skills Tested
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {chal.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#E9EDF6] text-[#17213D] border border-[#D6DDEC]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </CardBody>

            <CardFooter className="py-3 px-5 sm:px-6 flex items-center justify-between text-xs bg-[#F8FAFC] border-t border-[#D6DDEC] transition-colors">
              <div className="flex items-center gap-1.5 text-[#166534] font-semibold text-xs">
                <ShieldCheck className="w-4 h-4 text-[#166534] shrink-0" />
                <span>{chal.potentialEvidence}</span>
              </div>

              <Button
                variant="coral"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  startChallenge(chal);
                }}
                icon={<Play className="w-3 h-3" />}
              >
                Start Challenge
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* 4. Interactive Challenge Modal */}
      {activeChallenge && (
        <Modal
          isOpen={!!activeChallenge}
          onClose={() => setActiveChallenge(null)}
          title={activeChallenge.title}
          subtitle={`${activeChallenge.difficulty} • Duration: ${activeChallenge.duration} • ${activeChallenge.potentialEvidence}`}
        >
          <div className="space-y-5 text-xs text-[#17213D]">
            <div className="p-4 rounded-card bg-[#F8FAFC] border border-[#D6DDEC] leading-relaxed">
              <span className="font-bold text-[#17213D] block mb-1 uppercase tracking-wider text-[10px]">Challenge Task:</span>
              <p className="text-[#53617B] text-xs">{activeChallenge.starterTask}</p>
            </div>

            {/* Test suites checklist */}
            <div>
              <h4 className="font-bold text-[#17213D] uppercase tracking-wider text-[11px] mb-2.5">
                Automated Verification Suites ({activeChallenge.tests.length})
              </h4>
              <div className="space-y-2">
                {activeChallenge.tests.map((t, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg border border-[#D6DDEC] flex items-center justify-between bg-white shadow-xs"
                  >
                    <span className="text-[#17213D] font-mono text-[11px]">{t.name}</span>
                    {testResults ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#166534]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#166534]" />
                        Passed
                      </span>
                    ) : (
                      <span className="text-[#53617B] text-[11px]">Pending verification</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Structured Evidence added confirmation */}
            {evidenceAdded && (
              <div className="p-4 rounded-card bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] space-y-3 animate-fade-in-up">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-base text-[#166534]">
                      <CheckCircle2 className="w-5 h-5 text-[#166534] shrink-0" />
                      <span>Challenge Complete ✓</span>
                    </div>
                    <p className="text-xs text-[#166534] font-medium mt-0.5">
                      Skill Evidence Added to Profile
                    </p>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]">
                    +15 Credits Earned
                  </span>
                </div>

                <div className="bg-white rounded-lg p-3.5 border border-[#86EFAC]">
                  <div className="text-xs font-bold text-[#17213D] mb-2">
                    {activeChallenge.skills[0]} • <span className="capitalize">{activeChallenge.difficulty}</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-[#53617B]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#166534] shrink-0" />
                      <span>✓ Challenge: {activeChallenge.title}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#166534] shrink-0" />
                      <span>✓ Project: Production Implementation Verified</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#166534] shrink-0" />
                      <span>✓ Learning activity: Automated Test Suite Validated</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-[#D6DDEC] flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveChallenge(null)}
              >
                Close
              </Button>

              <div className="flex items-center gap-2">
                {!evidenceAdded ? (
                  <Button
                    variant="coral"
                    size="sm"
                    isLoading={isRunningTests}
                    onClick={runTestSuites}
                    icon={<Play className="w-3.5 h-3.5" />}
                  >
                    Run Test Verification
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setActiveChallenge(null);
                      navigate('/skills');
                    }}
                    icon={<ArrowRight className="w-3.5 h-3.5" />}
                    iconPosition="right"
                  >
                    View Skill Profile
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ChallengesPage;
