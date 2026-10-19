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
          explanation: 'Route parameters are populated on req.params.',
        },
      },
      {
        id: 'mod_5',
        title: 'Centralized Error Handling Architecture',
        duration: '45 min',
        isCompleted: false,
        content: 'A standard error middleware has 4 arguments: (err, req, res, next). It intercepts caught rejections and standardizes error responses with structured JSON status messages.',
        codeSnippet: `app.use((err, req, res, next) => {\n  const status = err.statusCode || 500;\n  res.status(status).json({ success: false, error: err.message });\n});`,
        quiz: {
          question: 'How many arguments identify an Express error-handling middleware?',
          options: ['2', '3', '4 (err, req, res, next)', 'Variable'],
          correctIndex: 2,
          explanation: 'Express inspects function arity; 4 parameters identify it as an error handler.',
        },
      },
      {
        id: 'mod_6',
        title: 'Cap-Stone: End-to-End Skill Tracker REST API',
        duration: '60 min',
        isCompleted: false,
        content: 'Synthesize all 5 modules into a production Express router with full CRUD capabilities, schema validation, and verified unit test suites.',
        quiz: {
          question: 'Which method should be used for partial resource property updates?',
          options: ['PUT', 'POST', 'PATCH', 'OPTIONS'],
          correctIndex: 2,
          explanation: 'PATCH is the standard idempotent HTTP method for partial resource updates.',
        },
      },
    ],
  },
  {
    id: 'react_state_architecture',
    title: 'React Advanced State & Performance',
    level: 'Intermediate',
    duration: '5 Hours',
    modulesCount: 5,
    skillsTaught: ['React', 'TypeScript', 'State Management', 'Web Performance'],
    unlocksOpportunitiesText: 'Unlocks 5 Frontend Fellowships & Bounties',
    isRecommended: false,
    progressPercent: 20,
    description: 'Learn modern concurrent rendering, custom hook abstractions, and zero-flash optimistic UI architectures.',
    modules: [],
  },
  {
    id: 'cpp_graph_dsa',
    title: 'C++ Systems & Algorithmic Problem Solving',
    level: 'Advanced',
    duration: '6.5 Hours',
    modulesCount: 8,
    skillsTaught: ['C++', 'DSA', 'Graph Algorithms', 'Memory Management'],
    unlocksOpportunitiesText: 'Unlocks 3 Systems Engineering Fellowships',
    isRecommended: false,
    progressPercent: 40,
    description: 'Deep dive into pointer arithmetic, custom memory allocators, and graph optimization algorithms.',
    modules: [],
  },
];

export const LearnPage: React.FC = () => {
  const { awardCredits } = useUser();
  const navigate = useNavigate();

  const [activePath, setActivePath] = useState<LearningPath | null>(null);
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);

  // Interactive Classroom State
  const [isConceptExpanded, setIsConceptExpanded] = useState(false);
  const [isSendingRequest, setIsSendingRequest] = useState(false);
  const [requestReceived, setRequestReceived] = useState(false);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [completionState, setCompletionState] = useState<'idle' | 'completing' | 'completed'>('idle');

  const startPath = (path: LearningPath) => {
    setActivePath(path);
    setActiveModuleIndex(0);
    setIsConceptExpanded(false);
    setRequestReceived(false);
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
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

  const handleCompleteLesson = () => {
    setCompletionState('completing');
    setTimeout(() => {
      setCompletionState('completed');
      awardCredits(10, 'Completed REST API Lesson');

      if (activePath && activePath.modules[activeModuleIndex]) {
        activePath.modules[activeModuleIndex].isCompleted = true;
      }
    }, 450);
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in-up">
      {/* 1. Page Header */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#DDE2FF] text-[#657BFA] border border-[#657BFA]/20 mb-2">
            <BookOpen className="w-3.5 h-3.5 text-[#657BFA]" />
            <span>Targeted Skill Acceleration</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17213D]">
            Learning Curriculum
          </h1>
          <p className="text-sm text-[#53617B] mt-1 max-w-xl">
            Build the skills your opportunities demand. Structured paths feeding verified evidence directly into your profile.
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
            onClick={() => navigate('/challenges')}
          >
            Skill Challenges
          </Button>
        </div>
      </div>

      {/* 2. Recommended Based on Gap */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-[#657BFA]" />
          <h3 className="text-xs sm:text-sm font-bold text-[#17213D] uppercase tracking-wider">
            Recommended Based On Your Skill Gap
          </h3>
        </div>

        {LEARNING_PATHS.filter((p) => p.isRecommended).map((path) => (
          <div
            key={path.id}
            className="p-6 sm:p-7 rounded-card bg-[#17213D] border border-[#29385C] text-white shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-all"
          >
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex items-center gap-2 text-xs">
                <Badge variant="brand" size="sm">
                  Recommended For You
                </Badge>
                <span className="text-[#D6DDEC]">•</span>
                <span className="text-[#D6DEEF] font-semibold">{path.level} Level</span>
                <span className="text-[#D6DDEC]">•</span>
                <span className="text-[#D6DEEF] font-semibold">{path.duration}</span>
              </div>

              <h4 className="text-lg sm:text-xl font-bold text-white">
                {path.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#D6DEEF] leading-relaxed">
                {path.description}
              </p>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {path.skillsTaught.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-0.5 rounded bg-[#243356] text-[#DDE2FF] border border-[#394B73] text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3">
              <div className="text-left lg:text-right">
                <span className="text-xs font-semibold text-[#657BFA] bg-[#1E2B4D] px-3 py-1 rounded-md border border-[#657BFA]/40 block">
                  {path.unlocksOpportunitiesText}
                </span>
                <span className="text-[11px] text-[#D6DEEF] mt-1 block">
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
      <div className="space-y-4">
        <h3 className="text-base font-bold text-[#17213D]">
          Learning Paths Catalog
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {LEARNING_PATHS.map((path) => (
            <Card key={path.id} hoverable onClick={() => startPath(path)} className="flex flex-col justify-between group">
              <CardBody className="p-5 sm:p-6 space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#53617B] mb-1">
                      <span>{path.level}</span>
                      <span className="text-[#D6DDEC]">•</span>
                      <span>{path.duration}</span>
                      <span className="text-[#D6DDEC]">•</span>
                      <span>{path.modulesCount} Modules</span>
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-[#17213D] leading-snug group-hover:text-[#657BFA] transition-colors">
                      {path.title}
                    </h4>
                  </div>
                  {path.isRecommended && (
                    <Badge variant="brand" size="sm">
                      Gap Focus
                    </Badge>
                  )}
                </div>

                <p className="text-xs text-[#53617B] line-clamp-2 leading-relaxed">
                  {path.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {path.skillsTaught.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#E9EDF6]/40 text-[#17213D] border border-[#D6DDEC]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardBody>

              <CardFooter className="py-3 px-5 sm:px-6 flex items-center justify-between text-xs bg-[#F8FAFC] border-t border-[#D6DDEC] transition-colors">
                <span className="font-semibold text-[#657BFA]">
                  {path.unlocksOpportunitiesText}
                </span>
                <span className="font-bold text-[#17213D] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  Start Path →
                </span>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* 4. Full 3-Column Learning Interface Modal */}
      {activePath && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-[#17213D]/70 backdrop-blur-sm animate-fade-in-up">
          <div className="relative bg-white w-full max-w-6xl rounded-card border border-[#D6DDEC] shadow-xl overflow-hidden z-10 flex flex-col max-h-[92vh] transition-colors">
            {/* Top Bar */}
            <div className="px-6 py-4 border-b border-[#D6DDEC] flex items-center justify-between bg-[#E9EDF6]/40">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-blue text-white flex items-center justify-center font-bold text-xs shadow-xs">
                  {activeModuleIndex + 1}
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#53617B] tracking-wider block">
                    {activePath.title}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#17213D] leading-none mt-0.5">
                    {(activePath.modules[activeModuleIndex] || activePath.modules[0])?.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setActivePath(null)}
                className="text-[#53617B] hover:text-[#17213D] p-1.5 rounded-lg hover:bg-[#E9EDF6] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 3-Column Split Content: LEFT | CENTER | RIGHT */}
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
              {/* COLUMN 1: Left Module Navigation */}
              <div className="w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-[#D6DDEC] p-4 bg-[#E9EDF6]/40 overflow-y-auto space-y-1 shrink-0">
                <span className="text-[11px] font-bold text-[#53617B] uppercase tracking-wider block mb-2 px-1">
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
                      className={`w-full text-left p-2.5 rounded-lg text-xs font-medium transition-all flex items-start gap-2.5 cursor-pointer ${
                        isCurrent
                          ? 'bg-[#DDE2FF] text-[#657BFA] font-bold border border-[#657BFA]/30 shadow-xs'
                          : 'text-[#53617B] hover:bg-[#E9EDF6] hover:text-[#17213D]'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {isCompleted ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        ) : isCurrent ? (
                          <span className="w-3.5 h-3.5 rounded-full border-2 border-[#657BFA] bg-white inline-block" />
                        ) : (
                          <span className="w-3.5 h-3.5 rounded-full border border-[#D6DDEC] inline-block" />
                        )}
                      </span>
                      <div className="leading-tight min-w-0">
                        <div className="truncate">{mod.title}</div>
                        <span className="text-[10px] text-[#53617B] font-normal">{mod.duration}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* COLUMN 2: Center Interactive Lesson Content */}
              <div className="flex-1 p-6 sm:p-7 overflow-y-auto space-y-6 text-xs sm:text-sm text-[#17213D]">
                {(() => {
                  const currentMod =
                    (activePath.modules.length > 0 ? activePath.modules : LEARNING_PATHS[0].modules)[
                      activeModuleIndex
                    ] || LEARNING_PATHS[0].modules[0];

                  return (
                    <>
                      {/* Lesson title & time */}
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#53617B] mb-1.5">
                          <Badge variant="brand" size="sm">
                            Module {activeModuleIndex + 1}
                          </Badge>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#53617B]" />
                            {currentMod.duration}
                          </span>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#17213D]">
                          {currentMod.title}
                        </h2>
                      </div>

                      {/* Main explanation */}
                      <div className="p-4 sm:p-5 rounded-card bg-[#E9EDF6]/40 border border-[#D6DDEC] leading-relaxed text-[#17213D] text-xs sm:text-sm">
                        {currentMod.content}
                      </div>

                      {/* Expandable Concept Deep Dive */}
                      {currentMod.expandableConcept && (
                        <div className="border border-[#D6DDEC] rounded-card overflow-hidden">
                          <button
                            onClick={() => setIsConceptExpanded(!isConceptExpanded)}
                            className="w-full p-3.5 bg-[#E9EDF6]/40 hover:bg-white flex items-center justify-between text-xs font-bold text-[#17213D] transition-colors cursor-pointer"
                          >
                            <span className="flex items-center gap-2">
                              <Sparkles className="w-3.5 h-3.5 text-[#657BFA]" />
                              <span>Deep Dive: {currentMod.expandableConcept.heading}</span>
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#53617B] transition-transform ${
                                isConceptExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isConceptExpanded && (
                            <div className="p-4 bg-white text-xs text-[#53617B] leading-relaxed border-t border-[#D6DDEC] animate-fade-in-up">
                              {currentMod.expandableConcept.details}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Interactive Live API Console */}
                      {currentMod.interactiveExample && (
                        <div className="p-4 sm:p-5 rounded-card border border-[#D6DDEC] bg-white space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold text-[#17213D] uppercase tracking-wider flex items-center gap-1.5">
                              <Terminal className="w-3.5 h-3.5 text-[#657BFA]" />
                              <span>Interactive Example • Live Request Simulator</span>
                            </h4>
                            <span className="text-[10px] text-[#53617B] font-mono">Sandbox Port: 5000</span>
                          </div>

                          <div className="p-3 rounded-lg bg-[#17213D] text-white font-mono text-xs flex items-center justify-between border border-[#29385C]">
                            <span className="text-emerald-400 font-bold">{currentMod.interactiveExample.method}</span>
                            <span className="text-slate-300 flex-1 ml-3 truncate">{currentMod.interactiveExample.endpoint}</span>
                            <Button
                              variant="primary"
                              size="sm"
                              className="py-1 px-3 text-[11px]"
                              isLoading={isSendingRequest}
                              onClick={handleTestRequest}
                              icon={<Play className="w-3 h-3" />}
                            >
                              Send Request
                            </Button>
                          </div>

                          {requestReceived && (
                            <div className="p-3.5 rounded-lg bg-[#17213D] text-slate-200 font-mono text-xs space-y-1.5 animate-fade-in-up border border-[#29385C]">
                              <div className="text-emerald-400 text-[11px] flex items-center gap-1.5 pb-1.5 border-b border-[#29385C]">
                                <CheckCircle2 className="w-3.5 h-3.5" />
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
                          <h4 className="text-xs font-bold text-[#53617B] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <Code2 className="w-3.5 h-3.5 text-accent-violet" />
                            <span>Code Implementation</span>
                          </h4>
                          <pre className="p-4 rounded-card bg-[#17213D] text-[#DDE2FF] font-mono text-xs overflow-x-auto leading-relaxed border border-[#29385C]">
                            <code>{currentMod.codeSnippet}</code>
                          </pre>
                        </div>
                      )}

                      {/* Mini Quiz */}
                      {currentMod.quiz && (
                        <div className="p-4 sm:p-5 rounded-card border border-[#D6DDEC] bg-white space-y-3.5">
                          <h4 className="text-xs font-bold text-[#17213D] uppercase tracking-wider flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#657BFA]" />
                            <span>Knowledge Checkpoint</span>
                          </h4>
                          <p className="text-xs font-bold text-[#17213D]">
                            {currentMod.quiz.question}
                          </p>

                          <div className="space-y-2">
                            {currentMod.quiz.options.map((opt, i) => (
                              <button
                                key={opt}
                                onClick={() => !quizSubmitted && setSelectedQuizOption(i)}
                                className={`w-full text-left p-3 rounded-lg border text-xs transition-colors cursor-pointer ${
                                  selectedQuizOption === i
                                    ? quizSubmitted
                                      ? i === currentMod.quiz.correctIndex
                                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold'
                                        : 'bg-rose-50 border-rose-500 text-rose-900 font-bold'
                                      : 'bg-[#DDE2FF] border-[#657BFA] text-[#657BFA] font-semibold'
                                    : 'border-[#D6DDEC] hover:bg-[#E9EDF6] text-[#17213D]'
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
                            <p className="text-xs text-[#53617B] p-3 rounded-lg bg-[#E9EDF6]/40 border border-[#D6DDEC] animate-fade-in-up">
                              {currentMod.quiz.explanation}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Smooth Multi-Step Lesson Completion Action */}
                      <div className="p-4 sm:p-5 rounded-card bg-[#E9EDF6]/40 border border-[#D6DDEC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <span className="font-bold text-[#17213D] block text-xs sm:text-sm">
                            {completionState === 'completed'
                              ? 'Lesson Verified ✓'
                              : 'Ready to complete this module?'}
                          </span>
                          <span className="text-[11px] text-[#53617B]">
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

              {/* COLUMN 3: Right Progress & Evidence Panel */}
              <div className="w-full lg:w-64 border-t lg:border-t-0 lg:border-r-0 lg:border-l border-[#D6DDEC] p-5 bg-[#E9EDF6]/30 space-y-5 shrink-0 overflow-y-auto">
                {/* Overall Path Progress */}
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#53617B] tracking-wider block mb-1">
                    Path Progression
                  </span>
                  <div className="flex items-baseline justify-between mb-1.5">
                    <span className="text-xl font-extrabold text-[#17213D]">
                      {Math.round(((activeModuleIndex + (completionState === 'completed' ? 1 : 0)) / (activePath.modules.length || 6)) * 100)}%
                    </span>
                    <span className="text-xs text-[#53617B]">
                      {activeModuleIndex + (completionState === 'completed' ? 1 : 0)} of {activePath.modules.length || 6} Lessons
                    </span>
                  </div>
                  <div className="w-full bg-[#E9EDF6] h-2 rounded-full overflow-hidden border border-[#D6DDEC]">
                    <div
                      className="bg-accent-blue h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${((activeModuleIndex + (completionState === 'completed' ? 1 : 0)) / (activePath.modules.length || 6)) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Skills Earned / Targeted */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-[#53617B] tracking-wider block">
                    Competencies Targeted
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activePath.skillsTaught.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-white border border-[#D6DDEC] text-[#17213D]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Practice Challenge Shortcut */}
                <div className="p-3.5 rounded-card bg-[#FFF3ED] border border-[#FF986B]/30 space-y-2 text-xs">
                  <span className="font-bold text-[#17213D] flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-[#FF986B]" />
                    <span>Practice Challenge</span>
                  </span>
                  <p className="text-[11px] text-[#53617B] leading-snug">
                    Ready to prove this skill? Attempt the 45-minute REST API Benchmark.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full py-1 text-[11px] bg-white text-[#17213D] border-[#FF986B]/40 hover:bg-[#FFF3ED]"
                    onClick={() => {
                      setActivePath(null);
                      navigate('/challenges');
                    }}
                  >
                    Take Benchmark →
                  </Button>
                </div>

                {/* Unlocked Opportunities Indicator */}
                <div className="p-3.5 rounded-card bg-white border border-[#D6DDEC] space-y-1.5 text-xs shadow-xs">
                  <span className="font-bold text-[#17213D] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#657BFA]" />
                    <span>Target Impact</span>
                  </span>
                  <p className="text-[11px] text-[#53617B] leading-snug">
                    Completing this module closes your single highest-leverage gap for the{' '}
                    <strong className="text-[#17213D]">National Web Innovation Hackathon</strong>.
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
