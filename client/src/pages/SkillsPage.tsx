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
    lastUpdated: '10 Sep 2026',
    status: 'verified',
    whyThisLevel: [
      'Responsive design across multiple viewports demonstrated',
      'Custom theme configuration implemented',
    ],
    evidenceList: [
      {
        type: 'project',
        title: 'BharatSkill Nexus UI Implementation',
        date: '10 Sep 2026',
        description: 'Built clean, professional design system with responsive sidebar, badges, and accessible forms.',
      },
    ],
    improvementTopics: ['Custom Tailwind Plugins', 'Container Queries', 'Design Tokens Integration'],
  },
];

export const SkillsPage: React.FC = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [skills, setSkills] = useState<SkillItem[]>(INITIAL_SKILLS);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'graph3d'>('grid');
  const [isAddEvidenceOpen, setIsAddEvidenceOpen] = useState(false);

  const categories = ['All', 'Programming', 'Web Development', 'Tools & Infrastructure'];

  const filteredSkills = skills.filter((s) =>
    activeCategory === 'All' ? true : s.category === activeCategory
  );

  // Consolidated Chronological Evidence Timeline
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
    <div className="space-y-8 pb-12">
      {/* 1. Page Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            My Skills & Evidence
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Build skills. Add verifiable evidence. Strengthen your profile for high-match opportunities.
          </p>
        </div>

        <div className="flex items-center gap-2">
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1 border-b border-slate-200">
        <div className="flex items-center gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* View mode toggle: Grid vs 3D Knowledge Map */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto text-xs font-semibold">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-3 py-1 rounded-md transition-colors ${
              viewMode === 'grid' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Curated Grid
          </button>
          <button
            onClick={() => setViewMode('graph3d')}
            className={`px-3 py-1 rounded-md transition-colors flex items-center gap-1 ${
              viewMode === 'graph3d' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3 h-3 text-blue-600" />
            <span>Interactive 3D Graph</span>
          </button>
        </div>
      </div>

      {/* 3D Knowledge Graph View if selected */}
      {viewMode === 'graph3d' && (
        <SkillGraph3D className="animate-fade-in-up" />
      )}

      {/* 3. Skill Cards Grid (NO percentage bars; labels, evidence counts & confidence) */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in-up">
        {filteredSkills.map((skill) => {
          const isGap = skill.status === 'gap';

          return (
            <Card
              key={skill.id}
              hoverable
              onClick={() => setSelectedSkill(skill)}
              className={isGap ? 'border-amber-200 bg-amber-50/20' : ''}
            >
              <CardBody className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">
                      {skill.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-0.5 flex items-center gap-2">
                      {skill.name}
                      {skill.confidence === 'High' && (
                        <span title="High Evidence Confidence">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        </span>
                      )}
                    </h3>
                  </div>

                  <Badge
                    variant={isGap ? 'warning' : 'success'}
                    size="sm"
                    icon={isGap ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                  >
                    {skill.level}
                  </Badge>
                </div>

                {/* Evidence Metrics */}
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-500 block text-[11px]">Confidence</span>
                    <span className="font-semibold text-slate-800">{skill.confidence}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Evidence</span>
                    <span className="font-semibold text-slate-800">
                      {skill.evidenceCount} {skill.evidenceCount === 1 ? 'Proof' : 'Proofs'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Updated</span>
                    <span className="font-semibold text-slate-800">{skill.lastUpdated}</span>
                  </div>
                </div>

                {/* Why this level brief */}
                <div className="text-xs text-slate-600 line-clamp-2">
                  ✓ {skill.whyThisLevel[0]}
                </div>
              </CardBody>

              <CardFooter className="py-3 px-5 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Click to inspect</span>
                <span className="font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                  View Evidence →
                </span>
              </CardFooter>
            </Card>
          );
        })}
        </div>
      )}

      {/* 4. Evidence Timeline Section (Section 17) */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Evidence Timeline
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Chronological proof of your projects, challenges, and peer reviews.
            </p>
          </div>
          <Badge variant="neutral" size="sm">
            5 Total Proofs Logged
          </Badge>
        </div>

        <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {allEvidence.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-[1.85rem] top-1 w-3.5 h-3.5 rounded-full bg-white border-2 border-blue-600 group-hover:scale-125 transition-transform" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{item.date}</span>
                  <span className="text-slate-400">•</span>
                  <span className="font-semibold text-slate-900">{item.title}</span>
                  <Badge
                    variant={
                      item.type === 'project'
                        ? 'brand'
                        : item.type === 'challenge'
                        ? 'warning'
                        : item.type === 'peer_review'
                        ? 'neutral'
                        : 'success'
                    }
                    size="sm"
                  >
                    {item.type.replace('_', ' ')}
                  </Badge>
                </div>
                <span className="text-slate-500 font-medium">{item.skill}</span>
              </div>
              <p className="text-xs text-slate-600 mt-1 pl-0 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Skill Detail Modal (Section 16) */}
      {selectedSkill && (
        <Modal
          isOpen={!!selectedSkill}
          onClose={() => setSelectedSkill(null)}
          title={
            <div className="flex items-center gap-2">
              <span>{selectedSkill.name}</span>
              <Badge
                variant={selectedSkill.status === 'gap' ? 'warning' : 'success'}
                size="sm"
              >
                {selectedSkill.level} — Evidence-backed estimate
              </Badge>
            </div>
          }
          subtitle={`Category: ${selectedSkill.category} • Confidence: ${selectedSkill.confidence}`}
        >
          <div className="space-y-6 text-slate-800">
            {/* Why this level? */}
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Why this level?
              </h4>
              <ul className="space-y-2 text-xs">
                {selectedSkill.whyThisLevel.map((reason, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Evidence items */}
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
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
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h4 className="text-xs font-semibold text-slate-900 mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Improve {selectedSkill.name}</span>
              </h4>
              <p className="text-xs text-slate-600 mb-3">
                Focus on these high-leverage topics to advance to the next proficiency benchmark:
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {selectedSkill.improvementTopics.map((topic) => (
                  <span
                    key={topic}
                    className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-medium text-slate-700"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-slate-200">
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
          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Evidence Type
              </label>
              <select className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
                <option>GitHub Project / Repository</option>
                <option>Coding Challenge Completion</option>
                <option>Peer Review Confirmation</option>
                <option>Course Certificate / Learning Milestone</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Associated Skill
              </label>
              <select className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
                <option>React</option>
                <option>REST APIs</option>
                <option>C++</option>
                <option>Data Structures & Algorithms</option>
                <option>Git & GitHub</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Evidence Title
              </label>
              <input
                type="text"
                placeholder="e.g. Built Express REST API for Task Management"
                className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Proof URL (Repository or Live Demo)
              </label>
              <input
                type="url"
                placeholder="https://github.com/your-username/project"
                className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-200">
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
