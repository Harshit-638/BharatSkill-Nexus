import React, { useState } from 'react';
import { ShieldCheck, Trophy, FolderGit2, Users, Briefcase, Sparkles, Check, ArrowRight } from 'lucide-react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

interface GraphNode {
  id: string;
  label: string;
  category: 'student' | 'skill' | 'evidence' | 'opportunity';
  typeLabel: string;
  x: number; // percentage 0 - 100
  y: number; // percentage 0 - 100
  confidence?: 'High' | 'Medium' | 'Developing';
  detail: string;
  connections: string[];
}

const GRAPH_NODES: GraphNode[] = [
  // Center Student Node
  {
    id: 'node_student',
    label: 'Harshit (Student)',
    category: 'student',
    typeLabel: 'Verified Identity',
    x: 50,
    y: 50,
    detail: 'Full-Stack Software Engineering Path • 4 Verified Proofs',
    connections: ['node_react', 'node_cpp', 'node_rest', 'node_git'],
  },
  // Skill Nodes
  {
    id: 'node_react',
    label: 'React',
    category: 'skill',
    typeLabel: 'Frontend Competency',
    x: 28,
    y: 30,
    confidence: 'High',
    detail: 'Intermediate • 4 Pieces of Evidence • High Confidence',
    connections: ['node_student', 'node_proj_dashboard', 'node_chal_react', 'node_opp_hackathon'],
  },
  {
    id: 'node_cpp',
    label: 'C++ & DSA',
    category: 'skill',
    typeLabel: 'Core Programming',
    x: 72,
    y: 28,
    confidence: 'High',
    detail: 'Intermediate • 3 Challenges Verified • Algorithms & Complexity',
    connections: ['node_student', 'node_chal_dsa', 'node_opp_hackathon'],
  },
  {
    id: 'node_rest',
    label: 'REST APIs',
    category: 'skill',
    typeLabel: 'Active Gap Area',
    x: 32,
    y: 75,
    confidence: 'Developing',
    detail: 'Beginner • Active Gap • 7-Day Roadmap Ready to close',
    connections: ['node_student', 'node_learn_rest', 'node_opp_hackathon'],
  },
  {
    id: 'node_git',
    label: 'Git & GitHub',
    category: 'skill',
    typeLabel: 'Version Control',
    x: 68,
    y: 74,
    confidence: 'High',
    detail: 'Intermediate • Monorepo & Branch Protection Verified',
    connections: ['node_student', 'node_proj_dashboard'],
  },
  // Evidence / Project / Challenge Nodes
  {
    id: 'node_proj_dashboard',
    label: 'Project: Student Dashboard',
    category: 'evidence',
    typeLabel: 'Project Proof',
    x: 12,
    y: 18,
    detail: 'Modular React UI with responsive Tailwind tokens and custom routing',
    connections: ['node_react', 'node_git'],
  },
  {
    id: 'node_chal_react',
    label: 'Challenge: React State',
    category: 'evidence',
    typeLabel: 'Coding Benchmark',
    x: 14,
    y: 45,
    detail: '45-minute timed challenge on optimistic UI and state synchronization',
    connections: ['node_react'],
  },
  {
    id: 'node_chal_dsa',
    label: 'Challenge: Graph Traversal',
    category: 'evidence',
    typeLabel: 'Algorithmic Proof',
    x: 88,
    y: 18,
    detail: '14 of 14 tests passed on time-space complexity',
    connections: ['node_cpp'],
  },
  {
    id: 'node_learn_rest',
    label: 'Module: REST Architecture',
    category: 'evidence',
    typeLabel: 'Learning Progress',
    x: 14,
    y: 86,
    detail: 'Passed HTTP protocol & JSON schema verification',
    connections: ['node_rest'],
  },
  // Opportunity Node
  {
    id: 'node_opp_hackathon',
    label: 'Web Innovation Hackathon',
    category: 'opportunity',
    typeLabel: '93% Elite Match',
    x: 86,
    y: 78,
    detail: 'National Innovation Network • 3 Skills Matched • 1 Gap (REST APIs)',
    connections: ['node_react', 'node_cpp', 'node_rest'],
  },
];

export const SkillGraph3D: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('node_react');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const activeNode = GRAPH_NODES.find((n) => n.id === selectedNodeId) || GRAPH_NODES[0];

  // Helper to determine if node is connected to active/hovered node
  const isConnected = (targetId: string) => {
    const focusId = hoveredNodeId || selectedNodeId;
    if (targetId === focusId) return true;
    const focusNode = GRAPH_NODES.find((n) => n.id === focusId);
    if (!focusNode) return false;
    return focusNode.connections.includes(targetId);
  };

  const getNodeColor = (cat: GraphNode['category'], isFocus: boolean, isDimmed: boolean) => {
    if (isDimmed) return 'fill-slate-100 stroke-slate-300 opacity-40';
    switch (cat) {
      case 'student':
        return 'fill-slate-900 stroke-blue-500 stroke-2';
      case 'skill':
        return isFocus ? 'fill-blue-600 stroke-blue-300 stroke-2' : 'fill-blue-50 stroke-blue-600 stroke-2';
      case 'evidence':
        return isFocus ? 'fill-emerald-600 stroke-emerald-300 stroke-2' : 'fill-emerald-50 stroke-emerald-600 stroke-2';
      case 'opportunity':
        return isFocus ? 'fill-amber-600 stroke-amber-300 stroke-2' : 'fill-amber-50 stroke-amber-600 stroke-2';
    }
  };

  return (
    <div className={`bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-sm ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase tracking-wider mb-0.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive 3D Skill Graph</span>
          </div>
          <h3 className="text-base font-bold text-slate-900">
            Skill & Evidence Knowledge Map
          </h3>
          <p className="text-xs text-slate-500">
            Hover and click nodes to explore the verified relationships between your skills, evidence proofs, and target opportunities.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-blue-500" />
            <span>Student</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-100 border border-blue-600" />
            <span>Skills</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-100 border border-emerald-600" />
            <span>Evidence</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-100 border border-amber-600" />
            <span>Opportunity</span>
          </div>
        </div>
      </div>

      {/* 3D Depth Interactive Canvas Container */}
      <div className="perspective-1000 relative w-full h-[380px] sm:h-[420px] bg-slate-50/70 rounded-xl border border-slate-200 overflow-hidden select-none">
        {/* SVG connection lines with depth styling */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {GRAPH_NODES.flatMap((node) =>
            node.connections.map((targetId) => {
              const target = GRAPH_NODES.find((n) => n.id === targetId);
              if (!target || target.id < node.id) return null; // prevent duplicate lines

              const connectedToFocus = isConnected(node.id) && isConnected(target.id);
              const isDimmed = !isConnected(node.id) && !isConnected(target.id);

              return (
                <line
                  key={`${node.id}-${target.id}`}
                  x1={`${node.x}%`}
                  y1={`${node.y}%`}
                  x2={`${target.x}%`}
                  y2={`${target.y}%`}
                  stroke={connectedToFocus ? '#2563EB' : isDimmed ? '#E2E8F0' : '#CBD5E1'}
                  strokeWidth={connectedToFocus ? 2.5 : 1.2}
                  strokeDasharray={node.category === 'opportunity' || target.category === 'opportunity' ? '4 4' : undefined}
                  className="transition-all duration-300"
                />
              );
            })
          )}
        </svg>

        {/* Graph Nodes */}
        {GRAPH_NODES.map((node) => {
          const isSelected = selectedNodeId === node.id;
          const isHovered = hoveredNodeId === node.id;
          const connected = isConnected(node.id);
          const isDimmed = !connected && !isSelected && !isHovered;

          return (
            <div
              key={node.id}
              onClick={() => setSelectedNodeId(node.id)}
              onMouseEnter={() => setHoveredNodeId(node.id)}
              onMouseLeave={() => setHoveredNodeId(null)}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: `translate(-50%, -50%) ${
                  isSelected || isHovered ? 'scale(1.1) translateZ(20px)' : 'scale(1) translateZ(0px)'
                }`,
              }}
              className={`absolute cursor-pointer transition-all duration-200 z-10 flex flex-col items-center group ${
                isDimmed ? 'opacity-35' : 'opacity-100'
              }`}
            >
              {/* Node Circle */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shadow-sm transition-all duration-200 ${
                  node.category === 'student'
                    ? 'bg-slate-900 text-white ring-4 ring-blue-500/30'
                    : node.category === 'skill'
                    ? isSelected
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-white text-blue-800 border-2 border-blue-600 hover:border-blue-700'
                    : node.category === 'evidence'
                    ? isSelected
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-white text-emerald-800 border-2 border-emerald-600'
                    : isSelected
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-white text-amber-800 border-2 border-amber-600'
                }`}
              >
                {node.category === 'student' ? (
                  'HS'
                ) : node.category === 'skill' ? (
                  node.label.substring(0, 2)
                ) : node.category === 'evidence' ? (
                  <ShieldCheck className="w-4 h-4" />
                ) : (
                  <Trophy className="w-4 h-4" />
                )}
              </div>

              {/* Node Text Label */}
              <span
                className={`mt-1 text-[11px] font-semibold whitespace-nowrap px-2 py-0.5 rounded transition-colors ${
                  isSelected
                    ? 'bg-slate-900 text-white'
                    : 'bg-white/90 text-slate-800 border border-slate-200 shadow-xs'
                }`}
              >
                {node.label}
              </span>
            </div>
          );
        })}

        {/* Selected Node Details Card (Bottom Overlay) */}
        <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-auto sm:max-w-md bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl p-3.5 shadow-md z-20 animate-fade-in-up">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {activeNode.typeLabel}
                </span>
                {activeNode.confidence && (
                  <Badge variant={activeNode.confidence === 'High' ? 'success' : 'warning'} size="sm">
                    {activeNode.confidence} Confidence
                  </Badge>
                )}
              </div>
              <h4 className="text-sm font-bold text-slate-900">{activeNode.label}</h4>
              <p className="text-xs text-slate-600 mt-0.5 leading-snug">{activeNode.detail}</p>
            </div>

            <span className="text-[11px] text-blue-600 font-semibold shrink-0">
              {activeNode.connections.length} Links
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillGraph3D;
