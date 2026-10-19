import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowLeft, ShieldCheck, Cpu, Heart } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:py-24 text-center flex-1 flex flex-col justify-center items-center animate-fade-in-up">
      <div className="w-16 h-16 rounded-card bg-gradient-to-tr from-[#657BFA] via-[#A18AF5] to-[#FF986B] p-[2px] mb-6 shadow-sm">
        <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-[#657BFA]" />
        </div>
      </div>

      <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#DDE2FF] border border-[#657BFA]/20 text-[#657BFA] text-xs font-bold uppercase tracking-wider mb-4">
        <span>Build With Bharat 2.0</span>
      </div>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17213D] tracking-tight mb-4">
        About BharatSkill Nexus
      </h1>

      <p className="text-[#53617B] text-base max-w-2xl leading-relaxed mb-8">
        BharatSkill Nexus is on a mission to democratize skill monetization and career growth for Indian students through decentralized value exchange, peer-driven collaboration, and autonomous AI agents.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl text-left mb-8">
        <div className="p-5 rounded-card bg-white border border-[#D6DDEC] shadow-sm transition-colors">
          <div className="flex items-center space-x-2 text-[#FF986B] font-bold text-xs mb-1.5">
            <Heart className="w-4 h-4 text-[#FF986B]" />
            <span>Student-First</span>
          </div>
          <p className="text-xs text-[#53617B] leading-relaxed">
            Designed to bridge the gap between classroom theory and verified real-world opportunities.
          </p>
        </div>
        <div className="p-5 rounded-card bg-white border border-[#D6DDEC] shadow-sm transition-colors">
          <div className="flex items-center space-x-2 text-[#657BFA] font-bold text-xs mb-1.5">
            <Cpu className="w-4 h-4 text-[#657BFA]" />
            <span>Agentic AI</span>
          </div>
          <p className="text-xs text-[#53617B] leading-relaxed">
            Intelligent diagnostic feedback, gap analysis, and proactive opportunity matching.
          </p>
        </div>
        <div className="p-5 rounded-card bg-white border border-[#D6DDEC] shadow-sm transition-colors">
          <div className="flex items-center space-x-2 text-emerald-700 font-bold text-xs mb-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Zero-Cost MVP</span>
          </div>
          <p className="text-xs text-[#53617B] leading-relaxed">
            100% open-source architecture with React, Express, and Supabase PostgreSQL.
          </p>
        </div>
      </div>

      <Link
        to="/"
        className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-white hover:bg-[#E9EDF6] text-[#17213D] border border-[#D6DDEC] text-sm font-semibold transition-all shadow-xs"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Home</span>
      </Link>
    </div>
  );
};

export default AboutPage;
