import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Layers,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  FolderGit2,
  Trophy,
  Users,
  BookOpen,
  Calendar,
  Plus,
  ArrowRight,
  ExternalLink,
  Clock,
  Sparkles
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card, { CardHeader, CardBody, CardFooter } from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import EvidenceBadge, { EvidenceType } from '../components/ui/EvidenceBadge';
import SkillGraph3D from '../components/3d/SkillGraph3D';

interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'Web Development' | 'Tools & Infrastructure';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  confidence: 'High' | 'Medium' | 'Developing';
  evidenceCount: number;
  lastUpdated: string;
  status: 'verified' | 'in_progress' | 'gap';
  whyThisLevel: string[];
  evidenceList: {
    type: EvidenceType;
    title: string;
    date: string;
    description: string;
  }[];
  improvementTopics: string[];
}

const INITIAL_SKILLS: SkillItem[] = [
  // Programming
  {
    id: 'skill_cpp',
    name: 'C++',
    category: 'Programming',
    level: 'Intermediate',
    confidence: 'High',
    evidenceCount: 3,
    lastUpdated: '12 Sep 2026',
    status: 'verified',
    whyThisLevel: [
      'Data structures problem set completed',
      'Memory management & pointers demonstrated in academic lab',
      'LeetCode algorithmic problem challenge passed',
    ],
    evidenceList: [
      {
        type: 'challenge',
        title: 'C++ Algorithmic Sprint',
        date: '10 Sep 2026',
        description: 'Passed 14 of 14 test cases on custom graph traversal and memory constraints.',
      },
      {
        type: 'project',
        title: 'Academic File Compression Utility',
        date: '28 Aug 2026',
        description: 'Huffman coding implementation in C++ with custom binary tree parser.',
      },
    ],
    improvementTopics: ['C++20 Concepts', 'Concurrency & Threads', 'Modern Smart Pointers'],
  },
  {
    id: 'skill_dsa',
    name: 'Data Structures & Algorithms',
    category: 'Programming',
    level: 'Intermediate',
    confidence: 'High',
    evidenceCount: 4,
    lastUpdated: '11 Sep 2026',
    status: 'verified',
    whyThisLevel: [
      '150+ solved algorithmic problems',
      'Graph and Dynamic Programming challenge verified',
      'Code review by senior mentor',
    ],
    evidenceList: [
      {
        type: 'challenge',
        title: 'Trees & Dynamic Programming Benchmark',
        date: '11 Sep 2026',
        description: 'Verified O(n log n) efficiency on complex multi-state knapsack problem.',
      },
      {
        type: 'peer_review',
        title: 'Peer Review by Aarav Sharma',
        date: '04 Sep 2026',
        description: 'Validated time complexity documentation and edge case coverage.',
      },
    ],
    improvementTopics: ['Advanced Graph Algorithms (Trie, Segment Trees)', 'System Design Basics'],
  },
  {
    id: 'skill_python',
    name: 'Python',
    category: 'Programming',
    level: 'Intermediate',
    confidence: 'Medium',
    evidenceCount: 2,
    lastUpdated: '05 Sep 2026',
    status: 'verified',
    whyThisLevel: [
      'Data analysis script for student survey',
      'Python Automation challenge completed',
    ],
    evidenceList: [
      {
        type: 'challenge',
        title: 'Python Scripting & Regex Challenge',
        date: '05 Sep 2026',
        description: 'Automated CSV parsing and validation pipeline with 100% test accuracy.',
      },
    ],
    improvementTopics: ['FastAPI Backend Services', 'AsyncIO & Concurrency', 'Type Hinting (mypy)'],
  },

  // Web Development
  {
    id: 'skill_react',
    name: 'React',
    category: 'Web Development',
    level: 'Intermediate',
    confidence: 'High',
    evidenceCount: 4,
    lastUpdated: '12 Sep 2026',
    status: 'verified',
    whyThisLevel: [
      'Built and deployed Student Dashboard production client',
      'Completed React State & Component Architecture Challenge',
      'Peer-reviewed clean component structure',
      'Completed React Advanced Learning Path',
    ],
    evidenceList: [
      {
        type: 'project',
        title: 'Student Command Dashboard Application',
        date: '12 Sep 2026',
        description: 'Engineered modular React application with responsive Tailwind UI, custom contexts, and client routing.',
      },
      {
        type: 'challenge',
        title: 'React Architecture & State Challenge',
        date: '10 Sep 2026',
        description: 'Implemented complex multi-step modal and optimistic UI updates without race conditions.',
      },
      {
        type: 'peer_review',
        title: 'Peer Review by Priya Patel',
        date: '08 Sep 2026',
        description: 'Code audited for performance, accessible keyboard tags, and custom hook abstractions.',
      },
      {
        type: 'learning',
        title: 'React Production Patterns Learning Path',
        date: '05 Sep 2026',
        description: 'Passed 8 module assessments covering useEffect lifecycles and context isolation.',
      },
    ],
    improvementTopics: ['React 19 Actions & Optimistic Hooks', 'Server Components', 'React Query / TanStack caching'],
  },
  {
    id: 'skill_javascript',
    name: 'JavaScript / ES6+',
    category: 'Web Development',
    level: 'Intermediate',
    confidence: 'High',
    evidenceCount: 3,
    lastUpdated: '09 Sep 2026',
    status: 'verified',
    whyThisLevel: [
      'Asynchronous JS & Promises project completed',
      'Passed JS Engine Fundamentals test',
    ],
    evidenceList: [
      {
        type: 'project',
        title: 'Interactive Kanban Workspace',
        date: '02 Sep 2026',
        description: 'Vanilla JS DOM manipulation with drag-and-drop API and localStorage persistence.',
      },
    ],
    improvementTopics: ['Event Loop & Microtask Queue', 'Web Workers', 'Performance Profiling'],
  },
  {
    id: 'skill_rest',
    name: 'REST APIs',
    category: 'Web Development',
    level: 'Beginner',
    confidence: 'Developing',
    evidenceCount: 1,
    lastUpdated: '01 Sep 2026',
    status: 'gap',
    whyThisLevel: [
      'Consumes third-party APIs via fetch',
      'Needs demonstrated server-side CRUD endpoint implementation',
    ],
    evidenceList: [
      {
        type: 'learning',
        title: 'HTTP & REST Basics Module',
        date: '01 Sep 2026',
        description: 'Completed introduction to HTTP methods, status codes, and JSON payloads.',
      },
    ],
    improvementTopics: ['Express.js Endpoint Creation', 'JWT Authentication & Middleware', 'Database Integration'],
  },

  // Tools
  {
    id: 'skill_git',
    name: 'Git & GitHub',
    category: 'Tools & Infrastructure',
    level: 'Intermediate',
    confidence: 'High',
    evidenceCount: 3,
    lastUpdated: '12 Sep 2026',
    status: 'verified',
    whyThisLevel: [
      'Daily active commits on GitHub',
      'Branching and pull request workflow demonstrated on open source repo',
      'Resolved merge conflicts in team hackathon',
    ],
    evidenceList: [
      {
        type: 'project',
        title: 'Multi-Contributor Repository Setup',
        date: '07 Sep 2026',
        description: 'Configured branch protection rules, GitHub Actions PR linting, and semantic commit tagging.',
      },
    ],
    improvementTopics: ['Git Interactive Rebase', 'Advanced CI/CD Workflows', 'Submodules & Monorepos'],
  },
  {
    id: 'skill_tailwind',
    name: 'Tailwind CSS',
    category: 'Tools & Infrastructure',
    level: 'Intermediate',
    confidence: 'High',
    evidenceCount: 3,
    lastUpdated: '12 Sep 2026',
    status: 'verified',
    whyThisLevel: [
      'Constructed complete production design system tokens',
      'Fluid responsive layouts across mobile & desktop',
    ],
    evidenceList: [
      {
        type: 'project',
        title: 'Tailwind Design Token System',
        date: '12 Sep 2026',
        description: 'Integrated custom fonts, fluid clamps, and CSS variable color primitives.',
      },
    ],
    improvementTopics: ['Container Queries', 'Animation Keyframes', 'Dynamic Theme Providers'],
  },
];

export const SkillsPage: React.FC = () => {
  const { awardCredits } = useUser();
  const navigate = useNavigate();

  const [skills, setSkills] = useState<SkillItem[]>(INITIAL_SKILLS);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'graph3d'>('grid');
  const [isAddEvidenceOpen, setIsAddEvidenceOpen] = useState(false);

  const categories = ['All', 'Programming', 'Web Development', 'Tools & Infrastructure'];

  const filteredSkills = skills.filter((s) => {
    if (activeCategory !== 'All' && s.category !== activeCategory) return false;
    return true;
  });

  const allEvidence = [
    {
      date: 'Sep 12',
      title: 'Built Student Command Dashboard',
      type: 'project' as EvidenceType,
      skill: 'React',
      desc: 'Modular React client with custom context and responsive Tailwind UI.',
    },
    {
      date: 'Sep 10',
      title: 'Completed React Architecture Challenge',
      type: 'challenge' as EvidenceType,
      skill: 'React',
      desc: '45-minute timed challenge on complex state and optimistic UI.',
    },
    {
      date: 'Sep 08',
      title: 'Peer Reviewed by Priya Patel',
      type: 'peer_review' as EvidenceType,
      skill: 'React',
      desc: 'Validated component accessibility, prop types, and clean hook boundaries.',
    },
    {
      date: 'Sep 05',
      title: 'Completed React Learning Path',
      type: 'learning' as EvidenceType,
      skill: 'React',
      desc: 'Mastered 8 modules on state management, useEffect, and performance.',
    },
    {
      date: 'Sep 01',
      title: 'Completed HTTP & REST Basics',
      type: 'learning' as EvidenceType,
      skill: 'REST APIs',
      desc: 'Introduction to HTTP methods, status codes, and JSON response models.',
    },
  ];

  return (
    <div className="space-y-8 pb-12 animate-fade-in-up">
      {/* 1. Page Header */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#DDE2FF] text-[#657BFA] border border-[#657BFA]/20 mb-2">
            <Layers className="w-3.5 h-3.5 text-[#657BFA]" />
            <span>Verifiable Skill Evidence</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17213D]">
            My Skills & Evidence
          </h1>
          <p className="text-sm text-[#53617B] mt-1 max-w-xl">
            Build skills. Add verifiable evidence. Strengthen your profile for high-match opportunities.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAddEvidenceOpen(true)}
            icon={<Plus className="w-3.5 h-3.5" />}
          >
            Add Evidence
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

      {/* 2. Category Filter & View Mode Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#D6DDEC]">
        <div className="flex items-center gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-[#17213D] text-white shadow-xs'
                  : 'text-[#53617B] hover:text-[#17213D] hover:bg-[#E9EDF6]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* View mode toggle: Grid vs 3D Knowledge Map */}
        <div className="flex items-center gap-1 bg-[#E9EDF6] border border-[#D6DDEC] p-1 rounded-card self-start sm:self-auto text-xs font-semibold">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-3 py-1 rounded-md transition-colors ${
              viewMode === 'grid' 
                ? 'bg-white text-[#17213D] shadow-xs' 
                : 'text-[#53617B] hover:text-[#17213D]'
            }`}
          >
            Curated Grid
          </button>
          <button
            onClick={() => setViewMode('graph3d')}
            className={`px-3 py-1 rounded-md transition-colors flex items-center gap-1.5 ${
              viewMode === 'graph3d' 
                ? 'bg-white text-[#657BFA] shadow-xs' 
                : 'text-[#53617B] hover:text-[#17213D]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#657BFA]" />
            <span>Interactive 3D Graph</span>
          </button>
        </div>
      </div>

      {/* 3D Knowledge Graph View if selected */}
      {viewMode === 'graph3d' && (
        <SkillGraph3D className="animate-fade-in-up" />
      )}

      {/* 3. Skill Cards Grid */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in-up">
        {filteredSkills.map((skill) => {
          const isGap = skill.status === 'gap';

          return (
            <Card
              key={skill.id}
              hoverable
              onClick={() => setSelectedSkill(skill)}
              className={isGap ? 'border-[#FF986B]/40 bg-[#FFF3ED]/40' : ''}
            >
              <CardBody className="p-5 sm:p-6 space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#53617B] tracking-wider">
                      {skill.category}
                    </span>
                    <h3 className="text-base font-bold text-[#17213D] mt-0.5 flex items-center gap-2">
                      {skill.name}
                      {skill.confidence === 'High' && (
                        <span title="High Evidence Confidence">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        </span>
                      )}
                    </h3>
                  </div>

                  <Badge
                    variant={isGap ? 'coral' : 'success'}
                    size="sm"
                    icon={isGap ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                  >
                    {skill.level}
                  </Badge>
                </div>

                {/* Evidence Metrics */}
                <div className="p-3 rounded-card bg-[#E9EDF6]/50 border border-[#D6DDEC] flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[#53617B] block text-[11px]">Confidence</span>
                    <span className="font-bold text-[#17213D]">{skill.confidence}</span>
                  </div>
                  <div>
                    <span className="text-[#53617B] block text-[11px]">Evidence</span>
                    <span className="font-bold text-[#17213D]">
                      {skill.evidenceCount} {skill.evidenceCount === 1 ? 'Proof' : 'Proofs'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#53617B] block text-[11px]">Updated</span>
                    <span className="font-bold text-[#17213D]">{skill.lastUpdated}</span>
                  </div>
                </div>

                {/* Why this level brief */}
                <div className="text-xs text-[#53617B] line-clamp-2">
                  ✓ {skill.whyThisLevel[0]}
                </div>
              </CardBody>

              <CardFooter className="py-3 px-5 sm:px-6 flex items-center justify-between text-xs bg-[#F8FAFC] border-t border-[#D6DDEC] transition-colors">
                <span className="text-[#53617B] font-medium">Click to inspect</span>
                <span className="font-bold text-[#657BFA] hover:underline flex items-center gap-1">
                  View Evidence →
                </span>
              </CardFooter>
            </Card>
          );
        })}
        </div>
      )}

      {/* 4. Evidence Timeline Section */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#17213D]">
              Evidence Timeline
            </h3>
            <p className="text-xs text-[#53617B] mt-0.5">
              Chronological proof of your projects, challenges, and peer reviews.
            </p>
          </div>
          <Badge variant="brand" size="sm">
            5 Total Proofs Logged
          </Badge>
        </div>

        <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#D6DDEC]">
          {allEvidence.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-[1.85rem] top-1 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#657BFA] group-hover:scale-125 transition-transform" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#17213D]">{item.date}</span>
                  <span className="text-[#D6DDEC]">•</span>
                  <span className="font-semibold text-[#17213D]">{item.title}</span>
                  <Badge
                    variant={
                      item.type === 'project'
                        ? 'brand'
                        : item.type === 'challenge'
                        ? 'coral'
                        : item.type === 'peer_review'
                        ? 'violet'
                        : 'success'
                    }
                    size="sm"
                  >
                    {item.type.replace('_', ' ')}
                  </Badge>
                </div>
                <span className="text-[#53617B] font-medium">{item.skill}</span>
              </div>
              <p className="text-xs text-[#53617B] mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Skill Detail Modal */}
      {selectedSkill && (
        <Modal
          isOpen={!!selectedSkill}
          onClose={() => setSelectedSkill(null)}
          title={
            <div className="flex items-center gap-2">
              <span>{selectedSkill.name}</span>
              <Badge
                variant={selectedSkill.status === 'gap' ? 'coral' : 'success'}
                size="sm"
              >
                {selectedSkill.level} — Evidence-backed estimate
              </Badge>
            </div>
          }
          subtitle={`Category: ${selectedSkill.category} • Confidence: ${selectedSkill.confidence}`}
        >
          <div className="space-y-6 text-[#17213D]">
            {/* Why this level? */}
            <div>
              <h4 className="text-xs font-bold text-[#53617B] uppercase tracking-wider mb-2">
                Why this level?
              </h4>
              <ul className="space-y-2 text-xs">
                {selectedSkill.whyThisLevel.map((reason, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Evidence items */}
            <div>
              <h4 className="text-xs font-bold text-[#53617B] uppercase tracking-wider mb-2">
                Verified Evidence ({selectedSkill.evidenceList.length})
              </h4>
              <div className="space-y-2.5">
                {selectedSkill.evidenceList.map((ev, i) => (
                  <EvidenceBadge
                    key={i}
                    type={ev.type}
                    title={ev.title}
                    date={ev.date}
                    confidence={selectedSkill.confidence}
                  />
                ))}
              </div>
            </div>

            {/* Improve this skill */}
            <div className="p-4 rounded-card bg-[#E9EDF6]/40 border border-[#D6DDEC]">
              <h4 className="text-xs font-bold text-[#17213D] mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#657BFA]" />
                <span>Improve {selectedSkill.name}</span>
              </h4>
              <p className="text-xs text-[#53617B] mb-3 leading-relaxed">
                Focus on these high-leverage topics to advance to the next proficiency benchmark:
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {selectedSkill.improvementTopics.map((topic) => (
                  <span
                    key={topic}
                    className="px-2.5 py-1 rounded-md bg-white border border-[#D6DDEC] text-xs font-medium text-[#17213D]"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-[#D6DDEC]">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setSelectedSkill(null);
                    navigate('/learn');
                  }}
                  icon={<BookOpen className="w-3.5 h-3.5" />}
                >
                  Find Learning
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedSkill(null);
                    navigate('/peers');
                  }}
                  icon={<Users className="w-3.5 h-3.5" />}
                >
                  Find Peer for {selectedSkill.name}
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Add Evidence Modal */}
      {isAddEvidenceOpen && (
        <Modal
          isOpen={isAddEvidenceOpen}
          onClose={() => setIsAddEvidenceOpen(false)}
          title="Add Skill Evidence"
          subtitle="Submit a project URL, repository, or completed activity for verification"
        >
          <div className="space-y-4 text-xs text-[#17213D]">
            <div>
              <label className="block font-semibold mb-1">
                Evidence Type
              </label>
              <select className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none cursor-pointer">
                <option className="bg-white">GitHub Project / Repository</option>
                <option className="bg-white">Coding Challenge Completion</option>
                <option className="bg-white">Peer Review Confirmation</option>
                <option className="bg-white">Course Certificate / Learning Milestone</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">
                Associated Skill
              </label>
              <select className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none cursor-pointer">
                <option className="bg-white">React</option>
                <option className="bg-white">REST APIs</option>
                <option className="bg-white">C++</option>
                <option className="bg-white">Data Structures & Algorithms</option>
                <option className="bg-white">Git & GitHub</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">
                Evidence Title
              </label>
              <input
                type="text"
                placeholder="e.g. Built Express REST API for Task Management"
                className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] placeholder:text-[#53617B]/60 text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">
                Proof URL (Repository or Live Demo)
              </label>
              <input
                type="url"
                placeholder="https://github.com/your-username/project"
                className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] placeholder:text-[#53617B]/60 text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none"
              />
            </div>

            <div className="pt-3 flex items-center justify-end gap-2 border-t border-[#D6DDEC]">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsAddEvidenceOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setIsAddEvidenceOpen(false);
                  alert('Evidence submitted for automated indexing and verification!');
                }}
              >
                Submit Evidence
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default SkillsPage;
