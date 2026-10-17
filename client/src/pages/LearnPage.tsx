import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  ArrowRight,
  ShieldCheck,
  Check,
  Sparkles,
  ChevronRight,
  ChevronDown,
  X,
  Play,
  Terminal,
  Trophy,
  Lock,
  Code2
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card, { CardHeader, CardBody, CardFooter } from '../components/ui/Card';

interface LearningModule {
  id: string;
  title: string;
  duration: string;
  isCompleted: boolean;
  isLocked?: boolean;
  content: string;
  expandableConcept?: {
    heading: string;
    details: string;
  };
  interactiveExample?: {
    endpoint: string;
    method: 'GET' | 'POST';
    sampleResponse: string;
  };
  codeSnippet?: string;
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

interface LearningPath {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  modulesCount: number;
  skillsTaught: string[];
  unlocksOpportunitiesText: string;
  isRecommended: boolean;
  progressPercent: number;
  description: string;
  modules: LearningModule[];
}

const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'backend_fundamentals',
    title: 'Backend Fundamentals & REST Architecture',
    level: 'Beginner',
    duration: '4.5 Hours',
    modulesCount: 6,
    skillsTaught: ['Node.js', 'REST APIs', 'Express', 'JSON Schemas'],
    unlocksOpportunitiesText: 'Unlocks 4 Hackathons & 2 Backend Internships',
    isRecommended: true,
    progressPercent: 50,
    description: 'Master server-side architectures, HTTP request lifecycles, and build modular RESTful micro-services with Express.',
    modules: [
      {
        id: 'mod_1',
        title: 'HTTP Protocol & Stateless Architecture',
        duration: '35 min',
        isCompleted: true,
        content: 'HTTP is an application-layer request-response protocol. In a REST architecture, communication between client and server is completely stateless, meaning each request contains all context needed to execute.',
        expandableConcept: {
          heading: 'Why Statelessness Matters at Scale',
          details: 'Statelessness enables horizontal scaling because any server instance can handle any incoming request without sharing memory sessions.',
        },
        interactiveExample: {
          endpoint: 'GET /api/v1/health',
          method: 'GET',
          sampleResponse: '{\n  "status": "success",\n  "protocol": "HTTP/1.1",\n  "node": "Express.js"\n}',
        },
        quiz: {
          question: 'Which HTTP header specifies the payload format sent or received?',
          options: ['Content-Type', 'Accept-Encoding', 'Authorization', 'Cache-Control'],
          correctIndex: 0,
          explanation: 'Content-Type specifies the media type of the resource (e.g. application/json).',
        },
      },
      {
        id: 'mod_2',
        title: 'HTTP Methods: GET, POST, PUT, DELETE',
        duration: '45 min',
        isCompleted: true,
        content: 'RESTful architectures map business operations directly to HTTP verbs. GET retrieves data, POST creates a new resource, PUT replaces, PATCH mutates fields, and DELETE removes.',
        interactiveExample: {
          endpoint: 'POST /api/v1/students',
          method: 'POST',
          sampleResponse: '{\n  "id": "bsn_101",\n  "name": "Harshit Sharma",\n  "status": "created"\n}',
        },
        codeSnippet: `// Express.js Verb Mapping\napp.get('/api/users', getUsers);\napp.post('/api/users', createUser);\napp.delete('/api/users/:id', deleteUser);`,
        quiz: {
          question: 'What is the standard HTTP response code for a successfully created resource?',
          options: ['200 OK', '201 Created', '204 No Content', '301 Moved'],
          correctIndex: 1,
          explanation: 'HTTP 201 Created indicates the request succeeded and a new resource was created.',
        },
      },
      {
        id: 'mod_3',
        title: 'REST API Fundamentals with Express.js',
        duration: '50 min',
        isCompleted: false,
        content: 'Express is the de-facto Node.js web framework. Routing tables direct HTTP verbs and URI patterns to modular controller middleware functions that parse input and deliver JSON responses.',
        expandableConcept: {
          heading: 'Middleware Execution Lifecycle',
          details: 'Middleware functions have access to req, res, and next(). They can execute code, modify objects, end the response, or pass control to the next layer.',
        },
        interactiveExample: {
          endpoint: 'GET /api/v1/opportunities',
          method: 'GET',
          sampleResponse: '[\n  {\n    "id": "opp_1",\n    "title": "Web Innovation Hackathon",\n    "match": 93\n  }\n]',
        },
        codeSnippet: `import express from 'express';\nconst app = express();\napp.use(express.json());\n\napp.get('/api/health', (req, res) => {\n  res.json({ status: 'ok', server: 'online' });\n});`,
        quiz: {
          question: 'What Express middleware is required to parse incoming JSON request payloads?',
          options: ['express.static()', 'express.json()', 'express.urlencoded()', 'express.cookie()'],
          correctIndex: 1,
          explanation: 'express.json() parses incoming JSON bodies and populates req.body.',
        },
      },
      {
        id: 'mod_4',
        title: 'Route Parameters & Input Validation',
        duration: '40 min',
        isCompleted: false,
        content: 'Dynamic routes use path parameters (req.params.id) for identification and query strings (req.query) for filtering, sorting, and pagination.',
        quiz: {
          question: 'Where would you extract the ID in the route "/api/students/:id"?',
          options: ['req.body.id', 'req.params.id', 'req.query.id', 'req.headers.id'],
          correctIndex: 1,
          explanation: 'Named path tokens prefixed with a colon are extracted via req.params.',
        },
      },
      {
        id: 'mod_5',
        title: 'Error Handling Middleware & Status Codes',
        duration: '40 min',
        isCompleted: false,
        content: 'Centralized error handling middleware intercepts uncaught exceptions and delivers predictable, structured error JSON to the client agent.',
        quiz: {
          question: 'Which status code indicates an unauthenticated request?',
          options: ['400 Bad Request', '401 Unauthorized', '403 Forbidden', '404 Not Found'],
          correctIndex: 1,
          explanation: 'HTTP 401 signifies that the client lacks valid authentication credentials.',
        },
      },
      {
        id: 'mod_6',
        title: 'Integration Testing & Verification Proof',
        duration: '45 min',
        isCompleted: false,
        content: 'Automated integration tests verify route contracts, status codes, and JSON response schemas under repeatable conditions.',
        quiz: {
          question: 'Why are automated integration tests valuable for portfolio evidence?',
          options: [
            'They make the code longer',
            'They provide machine-verifiable proof of functionality',
            'They replace database migrations',
            'They reduce network latency'
          ],
          correctIndex: 1,
          explanation: 'Automated test suites offer reproducible evidence that can be independently audited by opportunity review agents.',
        },
      },
    ],
  },
  {
    id: 'frontend_architecture',
    title: 'Frontend Architecture with React & TypeScript',
    level: 'Intermediate',
    duration: '5 Hours',
    modulesCount: 7,
    skillsTaught: ['React', 'TypeScript', 'Tailwind CSS', 'State Management'],
    unlocksOpportunitiesText: 'Unlocks 5 Frontend Internships & Hackathons',
    isRecommended: false,
    progressPercent: 65,
    description: 'Build enterprise-grade, accessible React applications with type safety, custom hook boundaries, and modular component designs.',
    modules: [],
  },
  {
    id: 'dsa_problem_solving',
    title: 'Data Structures & Problem Solving Sprint',
    level: 'Intermediate',
    duration: '6 Hours',
    modulesCount: 8,
    skillsTaught: ['C++', 'DSA', 'Algorithms', 'Optimization'],
    unlocksOpportunitiesText: 'Unlocks 6 Competitive Coding Challenges',
    isRecommended: false,
    progressPercent: 40,
    description: 'Systematic approach to trees, graph traversals, dynamic programming patterns, and time-space complexity optimization.',
    modules: [],
  },
];

export const LearnPage: React.FC = () => {
  const { awardCredits } = useUser();
  const navigate = useNavigate();

  const [activePath, setActivePath] = useState<LearningPath | null>(null);
  const [activeModuleIndex, setActiveModuleIndex] = useState(2); // default to Module 3 (REST API Fundamentals)
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Interactive Live Request Simulator State (Section 4)
  const [isSendingRequest, setIsSendingRequest] = useState(false);
  const [requestReceived, setRequestReceived] = useState(false);

  // Concept Expansion Toggle (Section 4)
  const [isConceptExpanded, setIsConceptExpanded] = useState(false);

  // Completion State Machine (Section 3)
  const [completionState, setCompletionState] = useState<'idle' | 'completing' | 'completed'>('idle');

  const startPath = (path: LearningPath) => {
    setActivePath(path);
    const firstIncomplete = path.modules.findIndex((m) => !m.isCompleted);
    setActiveModuleIndex(firstIncomplete !== -1 ? firstIncomplete : 0);
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
    setIsSendingRequest(false);
    setRequestReceived(false);
    setIsConceptExpanded(false);
    setCompletionState('idle');
  };

  const handleTestRequest = () => {
    setIsSendingRequest(true);
    setTimeout(() => {
      setIsSendingRequest(false);
      setRequestReceived(true);
    }, 400);
  };

  const handleQuizAnswer = () => {
    if (selectedQuizOption === null) return;
    setQuizSubmitted(true);
  };

  // Section 3: Smooth multi-stage lesson completion
  const handleCompleteLesson = () => {
    setCompletionState('completing');
    setTimeout(() => {
      setCompletionState('completed');
      awardCredits(10, 'Completed REST API Lesson');

      // Update module status in path
      if (activePath && activePath.modules[activeModuleIndex]) {
        activePath.modules[activeModuleIndex].isCompleted = true;
      }
    }, 450);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* 1. Page Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in-up">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Learn
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Build the skills your opportunities demand. Structured paths feeding verified evidence directly into your profile.
          </p>
        </div>

        <div className="flex items-center gap-2">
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
            onClick={() => navigate('/challenges')}
          >
            Skill Challenges
          </Button>
        </div>
      </div>

      {/* 2. Recommended Based on Gap */}
      <div className="animate-fade-in-up stagger-1">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-blue-600" />
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Recommended Based On Your Skill Gap
          </h3>
        </div>

        {LEARNING_PATHS.filter((p) => p.isRecommended).map((path) => (
          <div
            key={path.id}
            className="p-6 rounded-xl bg-blue-50/50 border border-blue-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:shadow-xs transition-shadow"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs">
                <Badge variant="brand" size="sm">
                  Recommended For You
                </Badge>
                <span className="text-slate-500">•</span>
                <span className="text-slate-600 font-medium">{path.level} Level</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-600 font-medium">{path.duration}</span>
              </div>

              <h4 className="text-lg font-bold text-slate-900">
                {path.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {path.description}
              </p>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {path.skillsTaught.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded bg-white text-slate-800 border border-slate-200 text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3">
              <div className="text-right">
                <span className="text-xs font-semibold text-blue-700 bg-white px-2.5 py-1 rounded-md border border-blue-200 block">
                  {path.unlocksOpportunitiesText}
                </span>
                <span className="text-[11px] text-slate-500 mt-1 block">
                  Progress: {path.progressPercent}% ({path.modulesCount} Modules)
                </span>
              </div>
              <Button
                variant="primary"
                size="md"
                onClick={() => startPath(path)}
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Start Learning
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* 3. All Learning Paths Catalog */}
      <div className="space-y-4 animate-fade-in-up stagger-2">
        <h3 className="text-base font-bold text-slate-900">
          Learning Paths Catalog
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {LEARNING_PATHS.map((path) => (
            <Card key={path.id} hoverable onClick={() => startPath(path)} className="flex flex-col justify-between">
              <CardBody className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                      <span>{path.level}</span>
                      <span>•</span>
                      <span>{path.duration}</span>
                      <span>•</span>
                      <span>{path.modulesCount} Modules</span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 leading-snug">
                      {path.title}
                    </h4>
                  </div>
                  {path.isRecommended && (
                    <Badge variant="brand" size="sm">
                      Gap Focus
                    </Badge>
                  )}
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {path.description}
                </p>

                <div className="flex flex-wrap gap-1">
                  {path.skillsTaught.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardBody>

              <CardFooter className="py-3 px-5 flex items-center justify-between text-xs bg-slate-50/70">
                <span className="font-semibold text-blue-600">
                  {path.unlocksOpportunitiesText}
                </span>
                <span className="font-semibold text-slate-900 flex items-center gap-1">
                  Start Path →
                </span>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* 4. Full 3-Column Learning Interface (Section 28) */}
      {activePath && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in-up">
          <div className="relative bg-white w-full max-w-6xl rounded-xl border border-slate-200 shadow-2xl overflow-hidden z-10 flex flex-col max-h-[92vh]">
            {/* Top Bar */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                  {activeModuleIndex + 1}
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                    {activePath.title}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-none mt-0.5">
                    {(activePath.modules[activeModuleIndex] || activePath.modules[0])?.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setActivePath(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 3-Column Split Content: LEFT | CENTER | RIGHT */}
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
              {/* COLUMN 1: Left Module Navigation (Section 28) */}
              <div className="w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-slate-200 p-4 bg-slate-50/70 overflow-y-auto space-y-1 shrink-0">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2 px-1">
                  Curriculum Modules
                </span>
                {(activePath.modules.length > 0 ? activePath.modules : LEARNING_PATHS[0].modules).map((mod, idx) => {
                  const isCurrent = activeModuleIndex === idx;
                  const isCompleted = mod.isCompleted;

                  return (
                    <button
                      key={mod.id}
                      onClick={() => {
                        setActiveModuleIndex(idx);
                        setSelectedQuizOption(null);
                        setQuizSubmitted(false);
                        setIsSendingRequest(false);
                        setRequestReceived(false);
                        setIsConceptExpanded(false);
                        setCompletionState('idle');
                      }}
                      className={`w-full text-left p-2.5 rounded-lg text-xs font-medium transition-all flex items-start gap-2 ${
                        isCurrent
                          ? 'bg-blue-50 text-blue-700 font-bold border border-blue-200 shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {isCompleted ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        ) : isCurrent ? (
                          <span className="w-3.5 h-3.5 rounded-full border-2 border-blue-600 bg-white inline-block" />
                        ) : (
                          <span className="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block" />
                        )}
                      </span>
                      <div className="leading-tight min-w-0">
                        <div className="truncate">{mod.title}</div>
                        <span className="text-[10px] text-slate-400 font-normal">{mod.duration}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* COLUMN 2: Center Interactive Lesson Content (Section 4) */}
              <div className="flex-1 p-6 overflow-y-auto space-y-6 text-xs sm:text-sm text-slate-800">
                {(() => {
                  const currentMod =
                    (activePath.modules.length > 0 ? activePath.modules : LEARNING_PATHS[0].modules)[
                      activeModuleIndex
                    ] || LEARNING_PATHS[0].modules[0];

                  return (
                    <>
                      {/* Lesson title & time */}
                      <div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                          <Badge variant="brand" size="sm">
                            Module {activeModuleIndex + 1}
                          </Badge>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {currentMod.duration}
                          </span>
                        </div>
                        <h2 className="text-xl font-bold text-slate-900">
                          {currentMod.title}
                        </h2>
                      </div>

                      {/* Main explanation */}
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed text-slate-700 text-xs sm:text-sm">
                        {currentMod.content}
                      </div>

                      {/* Expandable Concept Deep Dive (Section 4) */}
                      {currentMod.expandableConcept && (
                        <div className="border border-slate-200 rounded-xl overflow-hidden">
                          <button
                            onClick={() => setIsConceptExpanded(!isConceptExpanded)}
                            className="w-full p-3 bg-slate-50/60 hover:bg-slate-100 flex items-center justify-between text-xs font-bold text-slate-800 transition-colors"
                          >
                            <span className="flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                              <span>Deep Dive: {currentMod.expandableConcept.heading}</span>
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-slate-400 transition-transform ${
                                isConceptExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isConceptExpanded && (
                            <div className="p-4 bg-white text-xs text-slate-600 leading-relaxed border-t border-slate-200 animate-fade-in-up">
                              {currentMod.expandableConcept.details}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Interactive "Try Example" Live API Console (Section 4) */}
                      {currentMod.interactiveExample && (
                        <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                              <Terminal className="w-3.5 h-3.5 text-slate-600" />
                              <span>Interactive Example • Live Request Simulator</span>
                            </h4>
                            <span className="text-[10px] text-slate-400 font-mono">Sandbox Port: 5000</span>
                          </div>

                          <div className="p-2.5 rounded-lg bg-slate-900 text-slate-100 font-mono text-xs flex items-center justify-between">
                            <span className="text-emerald-400 font-bold">{currentMod.interactiveExample.method}</span>
                            <span className="text-slate-300 flex-1 ml-3 truncate">{currentMod.interactiveExample.endpoint}</span>
                            <Button
                              variant="primary"
                              size="sm"
                              className="py-1 px-3 text-[11px] bg-blue-600 hover:bg-blue-500"
                              isLoading={isSendingRequest}
                              onClick={handleTestRequest}
                              icon={<Play className="w-3 h-3" />}
                            >
                              Send Request
                            </Button>
                          </div>

                          {requestReceived && (
                            <div className="p-3 rounded-lg bg-slate-900 text-slate-200 font-mono text-xs space-y-1 animate-fade-in-up">
                              <div className="text-emerald-400 text-[11px] flex items-center gap-1 pb-1 border-b border-slate-800">
                                <CheckCircle2 className="w-3 h-3" />
                                <span>HTTP 200 OK • Request understood</span>
                              </div>
                              <pre className="text-[11px] overflow-x-auto text-slate-300 pt-1">
                                <code>{currentMod.interactiveExample.sampleResponse}</code>
                              </pre>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Code Snippet */}
                      {currentMod.codeSnippet && (
                        <div>
                          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                            <Code2 className="w-3.5 h-3.5" />
                            <span>Code Implementation</span>
                          </h4>
                          <pre className="p-4 rounded-lg bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">
                            <code>{currentMod.codeSnippet}</code>
                          </pre>
                        </div>
                      )}

                      {/* Mini Quiz / Comprehension Check (Section 4) */}
                      {currentMod.quiz && (
                        <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
                          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                            <span>Knowledge Checkpoint</span>
                          </h4>
                          <p className="text-xs font-semibold text-slate-800">
                            {currentMod.quiz.question}
                          </p>

                          <div className="space-y-1.5">
                            {currentMod.quiz.options.map((opt, i) => (
                              <button
                                key={opt}
                                onClick={() => !quizSubmitted && setSelectedQuizOption(i)}
                                className={`w-full text-left p-2.5 rounded-lg border text-xs transition-colors ${
                                  selectedQuizOption === i
                                    ? quizSubmitted
                                      ? i === currentMod.quiz.correctIndex
                                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold'
                                        : 'bg-rose-50 border-rose-500 text-rose-950 font-semibold'
                                      : 'bg-blue-50 border-blue-400 text-blue-900 font-medium'
                                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>

                          {!quizSubmitted ? (
                            <Button
                              variant="outline"
                              size="sm"
                              disabled={selectedQuizOption === null}
                              onClick={handleQuizAnswer}
                            >
                              Verify Answer
                            </Button>
                          ) : (
                            <p className="text-xs text-slate-600 p-2.5 rounded bg-slate-50 border border-slate-200 animate-fade-in-up">
                              {currentMod.quiz.explanation}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Smooth Multi-Step Lesson Completion Action (Section 3) */}
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <span className="font-bold text-slate-900 block text-xs">
                            {completionState === 'completed'
                              ? 'Lesson Verified ✓'
                              : 'Ready to complete this module?'}
                          </span>
                          <span className="text-[11px] text-slate-500">
                            {completionState === 'completed'
                              ? '+10 SkillCredits awarded & evidence record updated'
                              : 'Advances your learning progress and logs evidence proof.'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {completionState === 'completed' ? (
                            <Button
                              variant="primary"
                              size="sm"
                              className="bg-emerald-600 hover:bg-emerald-700"
                              onClick={() => {
                                if (activeModuleIndex < (activePath.modules.length || 6) - 1) {
                                  setActiveModuleIndex((prev) => prev + 1);
                                  setSelectedQuizOption(null);
                                  setQuizSubmitted(false);
                                  setIsSendingRequest(false);
                                  setRequestReceived(false);
                                  setIsConceptExpanded(false);
                                  setCompletionState('idle');
                                } else {
                                  setActivePath(null);
                                }
                              }}
                            >
                              Next Lesson →
                            </Button>
                          ) : (
                            <Button
                              variant="primary"
                              size="sm"
                              isLoading={completionState === 'completing'}
                              onClick={handleCompleteLesson}
                              icon={<CheckCircle2 className="w-3.5 h-3.5" />}
                            >
                              Complete Lesson & Add Evidence
                            </Button>
                          )}
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>

              {/* COLUMN 3: Right Progress & Evidence Panel (Section 28) */}
              <div className="w-full lg:w-64 border-t lg:border-t-0 lg:border-r-0 lg:border-l border-slate-200 p-5 bg-slate-50/50 space-y-5 shrink-0 overflow-y-auto">
                {/* Overall Path Progress */}
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                    Path Progression
                  </span>
                  <div className="flex items-baseline justify-between mb-1.5">
                    <span className="text-xl font-bold text-slate-900">
                      {Math.round(((activeModuleIndex + (completionState === 'completed' ? 1 : 0)) / (activePath.modules.length || 6)) * 100)}%
                    </span>
                    <span className="text-xs text-slate-500">
                      {activeModuleIndex + (completionState === 'completed' ? 1 : 0)} of {activePath.modules.length || 6} Lessons
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-blue-600 h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${((activeModuleIndex + (completionState === 'completed' ? 1 : 0)) / (activePath.modules.length || 6)) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Skills Earned / Targeted */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                    Competencies Targeted
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {activePath.skillsTaught.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white border border-slate-200 text-slate-800"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* "Learn -> Prove" Shortcut to Challenges (Section 11) */}
                <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-2 text-xs">
                  <span className="font-bold text-amber-950 flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-amber-600" />
                    <span>Practice Challenge</span>
                  </span>
                  <p className="text-[11px] text-amber-900/90 leading-snug">
                    Ready to prove this skill? Attempt the 45-minute REST API Benchmark.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full py-1 text-[11px] bg-white text-amber-900 border-amber-300 hover:bg-amber-50"
                    onClick={() => {
                      setActivePath(null);
                      navigate('/challenges');
                    }}
                  >
                    Take Benchmark →
                  </Button>
                </div>

                {/* Unlocked Opportunities Indicator */}
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1.5 text-xs">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                    <span>Target Impact</span>
                  </span>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Completing this module closes your single highest-leverage gap for the{' '}
                    <strong>National Web Innovation Hackathon</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LearnPage;
