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
  { name: 'React', angle: 0, level: 'Intermediate', evidenceText: '2 Projects • 1 Challenge • 1 Review', opportunitiesCount: 5, color: 'border-[#657BFA]/40 text-[#17213D] bg-[#DDE2FF]' },
  { name: 'C++', angle: 60, level: 'Intermediate', evidenceText: '1 Project • 2 Challenges', opportunitiesCount: 4, color: 'border-[#D6DDEC] text-[#17213D] bg-[#E9EDF6]' },
  { name: 'DSA', angle: 120, level: 'Intermediate', evidenceText: '3 Benchmark Tests', opportunitiesCount: 6, color: 'border-[#86EFAC] text-[#166534] bg-[#DCFCE7]' },
  { name: 'REST APIs', angle: 180, level: 'Beginner (Gap)', evidenceText: '1 Learning Module (Active Gap)', opportunitiesCount: 3, color: 'border-[#FDE68A] text-[#92400E] bg-[#FEF3C7]' },
  { name: 'Git & GitHub', angle: 240, level: 'Intermediate', evidenceText: '1 Project • Multi-Contributor PR', opportunitiesCount: 4, color: 'border-[#A18AF5]/40 text-[#6B21A8] bg-[#F3E8FF]' },
  { name: 'TypeScript', angle: 300, level: 'Intermediate', evidenceText: '1 Dashboard Application', opportunitiesCount: 4, color: 'border-[#A5F3FC] text-[#155E75] bg-[#ECFEFF]' },
];

export const SkillOrbit3D: React.FC<{ onSkillClick?: (skillName: string) => void }> = ({ onSkillClick }) => {
  const navigate = useNavigate();
  const [activeSkill, setActiveSkill] = useState<OrbitItem>(ORBIT_ITEMS[0]);
  const [isRotating, setIsRotating] = useState(true);

  const radius = 135; // px orbit distance from center

  return (
    <div className="bg-white rounded-card border border-[#D6DDEC] p-6 space-y-4 shadow-sm transition-colors">
      <div className="flex items-center justify-between pb-3 border-b border-[#D6DDEC]">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#657BFA] tracking-wider block">
            Signature Skill Architecture
          </span>
          <h3 className="text-base font-bold text-[#17213D]">
            Interactive Skill Orbit
          </h3>
        </div>
        <button
          onClick={() => setIsRotating(!isRotating)}
          className="text-xs text-[#53617B] hover:text-[#17213D] font-medium px-2.5 py-1 rounded-lg bg-[#E9EDF6] border border-[#D6DDEC] transition-colors"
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
          <div className="absolute inset-4 rounded-full border border-dashed border-[#D6DDEC] pointer-events-none" />
          <div className="absolute inset-16 rounded-full border border-[#D6DDEC]/60 pointer-events-none" />

          {/* Center Student Nucleus */}
          <div className="relative z-20 w-16 h-16 rounded-full bg-[#17213D] text-white flex flex-col items-center justify-center shadow-lg border-2 border-[#657BFA] text-center cursor-default">
            <span className="text-xs font-bold leading-none">STUDENT</span>
            <span className="text-[9px] text-[#657BFA] mt-0.5 font-mono">Evidence</span>
          </div>

          {/* Orbiting Skill Satellites */}
          {ORBIT_ITEMS.map((item) => {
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
                className={`absolute z-30 cursor-pointer transition-all duration-300 px-3 py-1.5 rounded-xl border text-xs font-bold shadow-sm flex items-center gap-1.5 ${
                  item.color
                } ${isSelected ? 'ring-2 ring-[#657BFA] shadow-md' : 'hover:scale-110'}`}
              >
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>

        {/* Dynamic Skill Details Card */}
        <div className="w-full lg:max-w-xs p-5 rounded-xl bg-[#F8FAFC] border border-[#D6DDEC] space-y-3">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#53617B] tracking-wider block">
              Skill Orbit Inspection
            </span>
            <h4 className="text-lg font-bold text-[#17213D] mt-0.5">
              {activeSkill.name}
            </h4>
            <span className="text-xs font-semibold text-[#657BFA]">
              Proficiency: {activeSkill.level}
            </span>
          </div>

          <div className="text-xs space-y-2 py-2 border-y border-[#D6DDEC]">
            <div>
              <span className="text-[#53617B] block">Verified Evidence</span>
              <span className="font-medium text-[#17213D]">{activeSkill.evidenceText}</span>
            </div>
            <div>
              <span className="text-[#53617B] block">Active Demand</span>
              <span className="font-semibold text-[#FF986B]">{activeSkill.opportunitiesCount} opportunities require this skill</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/skills')}
            className="w-full py-2 px-3 rounded-lg bg-[#657BFA] hover:bg-[#5266E5] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
          >
            <span>Explore Skill Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillOrbit3D;
