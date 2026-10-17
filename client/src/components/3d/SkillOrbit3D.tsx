import React, { useState } from 'react';
import { ShieldCheck, Trophy, FolderGit2, Users, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface OrbitItem {
  name: string;
  angle: number; // in degrees
  level: string;
  evidenceText: string;
  opportunitiesCount: number;
  color: string;
}

const ORBIT_ITEMS: OrbitItem[] = [
  { name: 'React', angle: 0, level: 'Intermediate', evidenceText: '2 Projects • 1 Challenge • 1 Review', opportunitiesCount: 5, color: 'border-blue-600 text-blue-700 bg-blue-50' },
  { name: 'C++', angle: 60, level: 'Intermediate', evidenceText: '1 Project • 2 Challenges', opportunitiesCount: 4, color: 'border-slate-700 text-slate-800 bg-slate-100' },
  { name: 'DSA', angle: 120, level: 'Intermediate', evidenceText: '3 Benchmark Tests', opportunitiesCount: 6, color: 'border-emerald-600 text-emerald-700 bg-emerald-50' },
  { name: 'REST APIs', angle: 180, level: 'Beginner (Gap)', evidenceText: '1 Learning Module (Active Gap)', opportunitiesCount: 3, color: 'border-amber-500 text-amber-800 bg-amber-50' },
  { name: 'Git & GitHub', angle: 240, level: 'Intermediate', evidenceText: '1 Project • Multi-Contributor PR', opportunitiesCount: 4, color: 'border-purple-600 text-purple-700 bg-purple-50' },
  { name: 'TypeScript', angle: 300, level: 'Intermediate', evidenceText: '1 Dashboard Application', opportunitiesCount: 4, color: 'border-cyan-600 text-cyan-800 bg-cyan-50' },
];

export const SkillOrbit3D: React.FC<{ onSkillClick?: (skillName: string) => void }> = ({ onSkillClick }) => {
  const navigate = useNavigate();
  const [activeSkill, setActiveSkill] = useState<OrbitItem>(ORBIT_ITEMS[0]);
  const [isRotating, setIsRotating] = useState(true);

  const radius = 135; // px orbit distance from center

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-sm">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <span className="text-[10px] uppercase font-bold text-blue-600 tracking-wider block">
            Signature Skill Architecture
          </span>
          <h3 className="text-base font-bold text-slate-900">
            Interactive Skill Orbit
          </h3>
        </div>
        <button
          onClick={() => setIsRotating(!isRotating)}
          className="text-xs text-slate-500 hover:text-slate-800 font-medium px-2 py-1 rounded bg-slate-100"
        >
          {isRotating ? 'Pause Orbit' : 'Resume Orbit'}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 py-4">
        {/* The 3D Orbit Visualization */}
        <div
          className="relative w-[320px] h-[320px] sm:w-[340px] sm:h-[340px] flex items-center justify-center select-none"
          onMouseEnter={() => setIsRotating(false)}
          onMouseLeave={() => setIsRotating(true)}
        >
          {/* Orbital path rings */}
          <div className="absolute inset-4 rounded-full border border-dashed border-slate-200 pointer-events-none" />
          <div className="absolute inset-16 rounded-full border border-slate-100 pointer-events-none" />

          {/* Center Student Nucleus */}
          <div className="relative z-20 w-16 h-16 rounded-full bg-slate-900 text-white flex flex-col items-center justify-center shadow-lg border-2 border-blue-500 text-center cursor-default">
            <span className="text-xs font-bold leading-none">STUDENT</span>
            <span className="text-[9px] text-blue-300 mt-0.5 font-mono">Evidence</span>
          </div>

          {/* Orbiting Skill Satellites */}
          {ORBIT_ITEMS.map((item, index) => {
            const rad = (item.angle * Math.PI) / 180;
            const x = Math.cos(rad) * radius;
            const y = Math.sin(rad) * radius;

            const isSelected = activeSkill.name === item.name;

            return (
              <div
                key={item.name}
                onClick={() => {
                  setActiveSkill(item);
                  if (onSkillClick) onSkillClick(item.name);
                }}
                onMouseEnter={() => setActiveSkill(item)}
                style={{
                  transform: `translate(${x}px, ${y}px) ${isSelected ? 'scale(1.15)' : 'scale(1)'}`,
                }}
                className={`absolute z-30 cursor-pointer transition-all duration-300 px-3 py-1.5 rounded-lg border text-xs font-bold shadow-sm flex items-center gap-1.5 ${
                  item.color
                } ${isSelected ? 'ring-2 ring-blue-500 shadow-md' : 'hover:scale-110'}`}
              >
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>

        {/* Dynamic Skill Details Card */}
        <div className="w-full lg:max-w-xs p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
              Skill Orbit Inspection
            </span>
            <div className="flex items-center justify-between mt-1">
              <h4 className="text-lg font-bold text-slate-900">{activeSkill.name}</h4>
              <span className="text-xs px-2 py-0.5 rounded-full bg-white border border-slate-200 font-semibold text-slate-700">
                {activeSkill.level}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded bg-white border border-slate-200">
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">
                Demonstrated Evidence
              </span>
              <span className="font-semibold text-slate-800 flex items-center gap-1 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                {activeSkill.evidenceText}
              </span>
            </div>

            <div className="p-2.5 rounded bg-white border border-slate-200">
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">
                Associated Opportunities
              </span>
              <span className="font-semibold text-slate-800 flex items-center gap-1 mt-0.5">
                <Trophy className="w-3.5 h-3.5 text-amber-600" />
                {activeSkill.opportunitiesCount} Matching Hackathons & Roles
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate('/skills')}
            className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
          >
            <span>View Full Skill Breakdown</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillOrbit3D;
