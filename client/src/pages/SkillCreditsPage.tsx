import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Coins,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownLeft,
  BookOpen,
  Trophy,
  Users,
  Info,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

interface CreditLog {
  id: string;
  action: string;
  category: 'Earned' | 'Used';
  amount: number;
  date: string;
  counterpart?: string;
}

const INITIAL_LOGS: CreditLog[] = [
  {
    id: 'log_1',
    action: 'Completed React Architecture Challenge',
    category: 'Earned',
    amount: 15,
    date: '10 Sep 2026',
  },
  {
    id: 'log_2',
    action: 'Reviewed C++ Huffman Compression Project',
    category: 'Earned',
    amount: 10,
    date: '08 Sep 2026',
    counterpart: 'Aarav Sharma',
  },
  {
    id: 'log_3',
    action: 'Booked REST API Review Session',
    category: 'Used',
    amount: 10,
    date: '04 Sep 2026',
    counterpart: 'Priya Patel',
  },
  {
    id: 'log_4',
    action: 'Completed HTTP Fundamentals Learning Path',
    category: 'Earned',
    amount: 10,
    date: '01 Sep 2026',
  },
  {
    id: 'log_5',
    action: 'Initial Profile Onboarding Milestone',
    category: 'Earned',
    amount: 120,
    date: '28 Aug 2026',
  },
];

export const SkillCreditsPage: React.FC = () => {
  const { skillCredits } = useUser();
  const [logs] = useState<CreditLog[]>(INITIAL_LOGS);

  return (
    <div className="space-y-8 pb-12 animate-fade-in-up">
      {/* 1. Header */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#DDE2FF] text-[#17213D] border border-[#657BFA]/30">
              <Coins className="w-3.5 h-3.5 text-[#657BFA]" />
              <span>Internal Reputation System</span>
            </div>
            <Badge variant="success" size="sm">
              Active Balance
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17213D]">
            SkillCredits Ledger
          </h1>
          <p className="text-sm text-[#53617B] mt-1 max-w-xl">
            Your internal contribution balance for peer help, code reviews, and community learning.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link to="/peers">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Users className="w-4 h-4 text-[#53617B]" />
              <span>Find Peer Mentors</span>
            </Button>
          </Link>
          <Link to="/challenges">
            <Button variant="primary" size="sm" className="gap-1.5">
              <Trophy className="w-4 h-4" />
              <span>Earn in Challenges</span>
            </Button>
          </Link>
        </div>
      </div>

      <div className="space-y-6">
        {/* Clear Disclaimer Banner */}
        <div className="p-4 sm:p-5 rounded-card bg-[#DDE2FF]/60 border border-[#657BFA]/30 text-xs text-[#17213D] flex items-start gap-3.5 transition-colors">
          <Info className="w-5 h-5 text-[#657BFA] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-[#17213D] block text-xs sm:text-sm">
              Notice: SkillCredits are internal, non-monetary contribution points.
            </span>
            <p className="text-xs text-[#53617B] leading-relaxed">
              They are earned exclusively by solving verified coding challenges, teaching skills to peers, and reviewing peer projects.
              They cannot be bought, sold, or exchanged for real currency.
            </p>
          </div>
        </div>

        {/* Balance Overview Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Current Balance */}
          <div className="p-6 rounded-card bg-white border border-[#D6DDEC] shadow-sm flex flex-col justify-between transition-colors">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#53617B] tracking-wider">
                Available Contribution Balance
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#17213D] mt-2 flex items-baseline gap-2">
                <span>{skillCredits}</span>
                <span className="text-sm font-semibold text-[#53617B]">Credits</span>
              </div>
            </div>
            <p className="text-xs text-[#53617B] mt-5 pt-3 border-t border-[#D6DDEC]">
              Sufficient for ~{Math.floor(skillCredits / 10)} peer tutoring or code review sessions.
            </p>
          </div>

          {/* How to Earn */}
          <div className="p-6 rounded-card bg-white border border-[#D6DDEC] shadow-sm space-y-3.5 transition-colors">
            <span className="text-[10px] uppercase font-bold text-[#53617B] tracking-wider block">
              How to Earn
            </span>
            <ul className="space-y-2.5 text-xs text-[#17213D]">
              <li className="flex items-center justify-between">
                <span>Teach a peer session</span>
                <span className="font-bold text-[#166534]">+20 Credits</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Complete coding challenge</span>
                <span className="font-bold text-[#166534]">+15 Credits</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Review peer project</span>
                <span className="font-bold text-[#166534]">+10 Credits</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Complete 7-day roadmap milestone</span>
                <span className="font-bold text-[#166534]">+10 Credits</span>
              </li>
            </ul>
          </div>

          {/* How to Spend */}
          <div className="p-6 rounded-card bg-white border border-[#D6DDEC] shadow-sm space-y-3.5 transition-colors">
            <span className="text-[10px] uppercase font-bold text-[#53617B] tracking-wider block">
              How to Allocate
            </span>
            <ul className="space-y-2.5 text-xs text-[#17213D]">
              <li className="flex items-center justify-between">
                <span>Book 1-on-1 peer mentor</span>
                <span className="font-bold text-[#17213D]">10-20 Credits</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Request expert code review</span>
                <span className="font-bold text-[#17213D]">10 Credits</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Post community skill request</span>
                <span className="font-bold text-[#17213D]">15 Credits</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Activity Ledger Table */}
        <div className="bg-white rounded-card border border-[#D6DDEC] overflow-hidden shadow-sm transition-colors">
          <div className="p-5 sm:p-6 border-b border-[#D6DDEC] flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#17213D]">
                Contribution Activity Ledger
              </h3>
              <p className="text-xs text-[#53617B] mt-0.5">
                History of earned and allocated SkillCredits in your learning journey.
              </p>
            </div>
            <Badge variant="brand" size="sm">
              {logs.length} Transactions Logged
            </Badge>
          </div>

          <div className="divide-y divide-[#D6DDEC] text-xs">
            {logs.map((log) => {
              const isEarned = log.category === 'Earned';
              return (
                <div
                  key={log.id}
                  className="p-4 sm:p-5 flex items-center justify-between hover:bg-[#E9EDF6]/50 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        isEarned 
                          ? 'bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]' 
                          : 'bg-[#E9EDF6] text-[#53617B] border border-[#D6DDEC]'
                      }`}
                    >
                      {isEarned ? (
                        <ArrowDownLeft className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-[#17213D]">{log.action}</div>
                      <div className="text-[11px] text-[#53617B] mt-0.5">
                        {log.date}
                        {log.counterpart && <span> • With {log.counterpart}</span>}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`font-extrabold text-sm ${
                      isEarned ? 'text-[#166534]' : 'text-[#17213D]'
                    }`}
                  >
                    {isEarned ? `+${log.amount}` : `-${log.amount}`} Credits
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Link to Future Payments Roadmap */}
        <div className="p-4 sm:p-5 rounded-card bg-white border border-[#D6DDEC] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs transition-colors">
          <div className="flex items-center gap-2.5 text-[#17213D]">
            <ShieldCheck className="w-4 h-4 text-[#657BFA]" />
            <span>Interested in institutional sponsorship & recruitment payment specifications?</span>
          </div>
          <Link
            to="/payments"
            className="inline-flex items-center gap-1 text-[#657BFA] hover:text-[#5266E5] font-semibold"
          >
            <span>View Payments Roadmap</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SkillCreditsPage;
