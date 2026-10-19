import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  ShieldAlert,
  ArrowRight,
  Coins,
  Sparkles,
  CheckCircle2,
  Brain,
  Target,
  Map,
  Zap,
  Info
} from 'lucide-react';
import { AgentServiceItem, PremiumReportResult } from '../types/api';
import { fetchAgentServices, fetchPremiumReport } from '../services/api';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card, { CardBody, CardFooter } from '../components/ui/Card';
import Modal from '../components/ui/Modal';

export const PaymentsFuturePage: React.FC = () => {
  const [services, setServices] = useState<AgentServiceItem[]>([]);
  const [selectedReport, setSelectedReport] = useState<PremiumReportResult | null>(null);
  const [isLoadingReport, setIsLoadingReport] = useState(false);

  useEffect(() => {
    fetchAgentServices()
      .then((res) => {
        if (res.data) setServices(res.data);
      })
      .catch((err) => console.error('Failed to load agent services:', err));
  }, []);

  const handlePreviewReport = async (serviceId: string) => {
    setIsLoadingReport(true);
    try {
      const res = await fetchPremiumReport(serviceId);
      if (res.data) {
        setSelectedReport(res.data);
      }
    } catch (e) {
      console.error('Failed to preview report:', e);
    } finally {
      setIsLoadingReport(false);
    }
  };

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain': return Brain;
      case 'Target': return Target;
      case 'Map': return Map;
      default: return Zap;
    }
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in-up">
      {/* 1. Header Banner */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17213D]">
              Payments & Architecture Roadmap
            </h1>
            <Badge variant="coral" size="sm">
              Future Specification
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#53617B]">
            Payment gateway architecture roadmap and premium diagnostic capability specifications.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/credits">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Coins className="w-4 h-4 text-amber-500" />
              <span>View SkillCredits</span>
            </Button>
          </Link>
          <Link to="/opportunities">
            <Button variant="primary" size="sm" className="gap-1.5">
              <span>Browse Opportunities</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* 2. Notice / Disclaimer Card */}
      <div className="p-5 sm:p-6 rounded-card bg-[#FFF3ED] border border-[#FF986B]/30 text-xs text-[#17213D] space-y-2">
        <div className="flex items-center gap-2 font-bold text-sm text-[#17213D]">
          <ShieldAlert className="w-5 h-5 text-[#FF986B] shrink-0" />
          <span>Notice: Real Payments Are Not Active in this College Mini-Project Edition</span>
        </div>
        <p className="leading-relaxed text-[#53617B]">
          BharatSkill Nexus does not process monetary payments or charge fees. All platform peer learning, coding challenge evaluations, and roadmap milestones operate strictly on <strong>internal non-monetary SkillCredits</strong>.
        </p>
        <p className="leading-relaxed text-[#53617B]">
          Direct payment gateway integration (UPI, Net Banking, Razorpay) is documented below as an architectural design for <strong>Phase 2 institutional sponsorships</strong>.
        </p>
      </div>

      {/* 3. Planned Architecture Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Current Active System: SkillCredits */}
        <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider font-mono">
              Current System • Active
            </span>
            <Badge variant="success" size="sm">Operational</Badge>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-[#17213D]">
            Non-Monetary SkillCredits
          </h3>
          <p className="text-xs text-[#53617B] leading-relaxed">
            Students earn credits through verified effort: solving challenges, teaching peer sessions, and reviewing projects. Credits are non-transferable for fiat currency.
          </p>
          <ul className="space-y-2 text-xs text-[#17213D]">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Zero financial cost for students</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Earned through coding challenges (+15 SC)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Allocated for peer 1-on-1 tutoring sessions</span>
            </li>
          </ul>
        </div>

        {/* Future Roadmap: Sponsored Payments */}
        <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#657BFA] uppercase tracking-wider font-mono">
              Future Architecture • Roadmap
            </span>
            <Badge variant="brand" size="sm">Phase 2</Badge>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-[#17213D]">
            Institutional Payment Rails
          </h3>
          <p className="text-xs text-[#53617B] leading-relaxed">
            Direct payment gateway integrations for hackathon sponsors, corporate hiring stipends, and institutional bounty disbursements.
          </p>
          <ul className="space-y-2 text-xs text-[#17213D]">
            <li className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#657BFA] shrink-0" />
              <span>UPI & Razorpay integration for hackathon registration</span>
            </li>
            <li className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#657BFA] shrink-0" />
              <span>Automated stipend disbursements for interns</span>
            </li>
            <li className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#657BFA] shrink-0" />
              <span>Verified corporate escrow for engineering bounties</span>
            </li>
          </ul>
        </div>
      </div>

      {/* 4. Service Catalog Specifications */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-[#17213D]">
            AI Agent Services Catalog (Evaluation Mode)
          </h3>
          <p className="text-xs text-[#53617B]">
            Inference capabilities designed for the platform. Preview sample diagnostic intelligence outputs without payments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((srv) => {
            const Icon = getServiceIcon(srv.iconName);
            return (
              <Card key={srv.id} className="flex flex-col justify-between">
                <CardBody className="p-5 sm:p-6 space-y-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-[#DDE2FF] text-[#657BFA]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-[#53617B] uppercase tracking-wider block">
                          {srv.category}
                        </span>
                        <h4 className="text-base font-bold text-[#17213D] mt-0.5">
                          {srv.title}
                        </h4>
                      </div>
                    </div>
                    <Badge variant="coral" size="sm">
                      ₹{srv.priceInr} (Indicative)
                    </Badge>
                  </div>

                  <p className="text-xs text-[#53617B] leading-relaxed">
                    {srv.description}
                  </p>

                  <ul className="space-y-1.5 text-xs text-[#53617B]">
                    {srv.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#657BFA] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </CardBody>

                <CardFooter className="py-3 px-5 sm:px-6 flex items-center justify-between text-xs bg-[#F8FAFC] border-t border-[#D6DDEC] transition-colors">
                  <span className="text-[#53617B]">Latency: {srv.executionTime}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePreviewReport(srv.id)}
                  >
                    Preview Sample Report
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>

      {/* 5. Report Preview Modal */}
      {selectedReport && (
        <Modal
          isOpen={!!selectedReport}
          onClose={() => setSelectedReport(null)}
          title={selectedReport.serviceTitle}
          subtitle={`Generated: ${new Date(selectedReport.generatedAt).toLocaleDateString()} • Indicative Sample Output`}
        >
          <div className="space-y-4 text-xs text-[#17213D]">
            <div className="p-4 rounded-card bg-[#DDE2FF] border border-[#657BFA]/30">
              <span className="font-bold text-[#657BFA] block mb-1">Executive Summary</span>
              <p className="text-[#17213D] leading-relaxed">{selectedReport.executiveBriefing}</p>
            </div>

            <div className="space-y-2">
              <span className="font-bold text-[#17213D] block">Key Strategic Insights</span>
              {selectedReport.keyInsights.map((insight, idx) => (
                <div key={idx} className="p-3.5 bg-[#E9EDF6]/40 rounded-card border border-[#D6DDEC] space-y-0.5">
                  <div className="font-bold text-[#17213D]">{insight.heading}</div>
                  <div className="text-[#53617B]">{insight.detail}</div>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <span className="font-bold text-[#17213D] block">Strategic Checklist</span>
              <ul className="space-y-1.5 text-[#53617B]">
                {selectedReport.strategicChecklist.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-[#D6DDEC] flex items-center justify-between text-xs">
              <span className="text-[#53617B] font-mono">Status: Educational Simulation</span>
              <Button variant="primary" size="sm" onClick={() => setSelectedReport(null)}>
                Close Preview
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default PaymentsFuturePage;
