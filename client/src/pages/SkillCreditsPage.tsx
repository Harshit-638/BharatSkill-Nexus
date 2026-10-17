import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Coins,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownLeft,
  BookOpen,
  Trophy,
  Users,
  Clock,
  Sparkles,
  ExternalLink,
  Info
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import { AgentServiceItem, PaymentTransaction } from '../types/api';
import { fetchAgentServices, processX402Payment } from '../services/api';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card, { CardHeader, CardBody, CardFooter } from '../components/ui/Card';
import Modal from '../components/ui/Modal';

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
  const { user, skillCredits, setSkillCredits } = useUser();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'credits' | 'advanced_agent'>('credits');
  const [logs, setLogs] = useState<CreditLog[]>(INITIAL_LOGS);

  // x402 Advanced Agent services (preserved for track compliance)
  const [services, setServices] = useState<AgentServiceItem[]>([]);
  const [selectedService, setSelectedService] = useState<AgentServiceItem | null>(null);
  const [isProcessingX402, setIsProcessingX402] = useState(false);
  const [completedTx, setCompletedTx] = useState<PaymentTransaction | null>(null);

  useEffect(() => {
    fetchAgentServices()
      .then((res) => {
        if (res.data) setServices(res.data);
      })
      .catch((err) => console.error('Failed to load agent services:', err));
  }, []);

  const handleExecuteX402 = async (service: AgentServiceItem) => {
    setIsProcessingX402(true);
    try {
      const res = await processX402Payment({
        serviceId: service.id,
        userId: user?.id,
        profile: user || undefined,
        mode: 'demo',
      });
      if (res.transaction) {
        setCompletedTx(res.transaction);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessingX402(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* 1. Header (Section 26) */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            SkillCredits
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Your internal contribution balance for peer help, code reviews, and community learning.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg text-xs font-semibold">
          <button
            onClick={() => setActiveTab('credits')}
            className={`px-3 py-1.5 rounded-md transition-colors ${
              activeTab === 'credits'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Contribution Balance
          </button>
          <button
            onClick={() => setActiveTab('advanced_agent')}
            className={`px-3 py-1.5 rounded-md transition-colors ${
              activeTab === 'advanced_agent'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Advanced Agent (x402)
          </button>
        </div>
      </div>

      {activeTab === 'credits' ? (
        <div className="space-y-6">
          {/* Clear Disclaimer Banner (Section 26) */}
          <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-start gap-3">
            <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-slate-800">
                Notice: SkillCredits are internal, non-monetary contribution credits.
              </span>
              <p className="mt-0.5 text-slate-500">
                They are earned exclusively by teaching skills, completing challenges, and reviewing peer implementations.
                They cannot be purchased, traded, or converted to cash.
              </p>
            </div>
          </div>

          {/* Balance Overview Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Current Balance */}
            <div className="p-6 rounded-xl bg-white border border-slate-200 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">
                  Available Contribution Balance
                </span>
                <div className="text-3xl font-bold text-slate-900 mt-1">
                  {skillCredits} Credits
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-4">
                Sufficient for ~14 peer code reviews or tutoring sessions.
              </p>
            </div>

            {/* How to Earn */}
            <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-3">
              <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider block">
                How to Earn
              </span>
              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-center justify-between">
                  <span>Teach a peer skill</span>
                  <span className="font-bold text-emerald-700">+20 Credits</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Complete coding challenge</span>
                  <span className="font-bold text-emerald-700">+15 Credits</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Review peer project</span>
                  <span className="font-bold text-emerald-700">+10 Credits</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Help a student with a gap</span>
                  <span className="font-bold text-emerald-700">+10 Credits</span>
                </li>
              </ul>
            </div>

            {/* How to Use */}
            <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-3">
              <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider block">
                How to Use
              </span>
              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-center justify-between">
                  <span>Request 1-on-1 peer session</span>
                  <span className="font-bold text-slate-900">10–15 Credits</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Request mentor architecture review</span>
                  <span className="font-bold text-slate-900">10 Credits</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Community escrow support</span>
                  <span className="font-bold text-slate-900">5–10 Credits</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Activity Ledger Table */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Contribution Activity Ledger
                </h3>
                <p className="text-xs text-slate-500">
                  Verifiable history of your earned and allocated SkillCredits.
                </p>
              </div>
              <Badge variant="neutral" size="sm">
                {logs.length} Transactions Logged
              </Badge>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {logs.map((log) => {
                const isEarned = log.category === 'Earned';
                return (
                  <div
                    key={log.id}
                    className="p-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                          isEarned ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {isEarned ? (
                          <ArrowDownLeft className="w-4 h-4" />
                        ) : (
                          <ArrowUpRight className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">{log.action}</div>
                        <div className="text-[11px] text-slate-500">
                          {log.date}
                          {log.counterpart && <span> • With {log.counterpart}</span>}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`font-bold text-xs ${
                        isEarned ? 'text-emerald-700' : 'text-slate-800'
                      }`}
                    >
                      {isEarned ? `+${log.amount}` : `-${log.amount}`} Credits
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Advanced Agent & x402 Micropayments Tab (Preserved for Hackathon Track Requirements) */
        <div className="space-y-6">
          <div className="p-5 rounded-xl bg-blue-50/50 border border-blue-200 text-xs text-slate-700 space-y-1">
            <span className="font-bold text-blue-950 block">
              Autonomous Agent Services (Powered by x402-avm on Algorand TestNet)
            </span>
            <p className="text-slate-600 leading-relaxed">
              For computationally intensive operations (deep portfolio indexing, competitive radar calibration),
              agents can execute sub-second HTTP 402 micropayments settling on Algorand TestNet via the GoPlausible Facilitator.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((srv) => (
              <Card key={srv.id} className="flex flex-col justify-between">
                <CardBody className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                        {srv.category}
                      </span>
                      <h4 className="text-base font-bold text-slate-900 mt-0.5">
                        {srv.title}
                      </h4>
                    </div>
                    <Badge variant="brand" size="sm">
                      {srv.priceAlgo} (₹{srv.priceInr})
                    </Badge>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {srv.description}
                  </p>

                  <ul className="space-y-1 text-xs text-slate-600">
                    {srv.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </CardBody>

                <CardFooter className="py-3 px-5 flex items-center justify-between text-xs bg-slate-50/70">
                  <span className="text-slate-500">Execution: {srv.executionTime}</span>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setSelectedService(srv);
                      setCompletedTx(null);
                    }}
                  >
                    Run Agent Inference
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* x402 Execution Modal */}
      {selectedService && (
        <Modal
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
          title={`x402 Micropayment: ${selectedService.title}`}
          subtitle={`Protocol: x402-avm/1.0 • Settlement: Algorand TestNet (${selectedService.priceAlgo})`}
        >
          <div className="space-y-4 text-xs text-slate-800">
            {completedTx ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Settlement Finalized on Algorand TestNet</span>
                </div>
                <div className="p-2.5 rounded bg-white border border-emerald-200 font-mono text-[11px] text-slate-700 space-y-1">
                  <div>Tx ID: {completedTx.txHash}</div>
                  <div>Block Round: {completedTx.blockRound || 43920250}</div>
                  <div>Facilitator: https://facilitator.goplausible.xyz</div>
                </div>
                <div className="pt-2 flex items-center justify-between">
                  <a
                    href={completedTx.loraExplorerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-blue-600 hover:underline font-semibold"
                  >
                    <span>View on LoRA Algorand Explorer</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedService(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-slate-600 leading-relaxed">
                  You are about to execute pay-per-inference agent intelligence via x402 micropayments.
                  Sub-second finality is guaranteed by the Algorand consensus round.
                </p>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Service:</span>
                    <span className="font-bold text-slate-900">{selectedService.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Amount:</span>
                    <span className="font-bold text-blue-700">{selectedService.priceAlgo} (₹{selectedService.priceInr})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Network:</span>
                    <span className="font-medium text-slate-800">Algorand TestNet Node</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedService(null)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    isLoading={isProcessingX402}
                    onClick={() => handleExecuteX402(selectedService)}
                  >
                    Settle & Execute ({selectedService.priceAlgo})
                  </Button>
                </div>
              </>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default SkillCreditsPage;
