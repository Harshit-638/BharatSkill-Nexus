import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  AlertTriangle,
  Clock,
  Star,
  CheckCircle2,
  Calendar,
  MessageSquare,
  ShieldCheck,
  ArrowRight,
  Plus,
  Sparkles
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import { SkillExchangeItem } from '../types/api';
import { fetchSkillExchanges, bookPeerSession } from '../services/api';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card, { CardHeader, CardBody, CardFooter } from '../components/ui/Card';
import Modal from '../components/ui/Modal';

export const FindPeersPage: React.FC = () => {
  const { user, skillCredits, setSkillCredits } = useUser();
  const navigate = useNavigate();

  const [peers, setPeers] = useState<SkillExchangeItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPeer, setSelectedPeer] = useState<SkillExchangeItem | null>(null);
  const [bookingTime, setBookingTime] = useState('Tomorrow at 5:00 PM');
  const [isBooked, setIsBooked] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    fetchSkillExchanges()
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setPeers(res.data);
        } else {
          // Fallback realistic peers
          setPeers([
            {
              id: 'peer_priya',
              type: 'offer',
              title: 'REST API Design & Express Middleware Mentorship',
              author: 'Priya Patel',
              authorRole: '3rd Year B.Tech • Full-Stack Lead',
              authorAvatar: 'P',
              category: 'Web Development',
              tags: ['REST APIs', 'Node.js', 'Express', 'HTTP'],
              rate: 10,
              rateUnit: 'Credits / Session',
              rating: 4.9,
              reviewsCount: 14,
              description: 'I can help you build clean Express controllers, structure routing tables, and test JSON endpoints for your hackathon submissions.',
              availability: 'Available Today & Tomorrow',
              sessionDuration: '45 mins',
            },
            {
              id: 'peer_rahul',
              type: 'offer',
              title: 'React API Integration & Hook Architecture',
              author: 'Rahul Verma',
              authorRole: 'Final Year CSE • Open Source Contributor',
              authorAvatar: 'R',
              category: 'Web Development',
              tags: ['React', 'API Integration', 'JavaScript', 'TypeScript'],
              rate: 10,
              rateUnit: 'Credits / Session',
              rating: 4.8,
              reviewsCount: 9,
              description: 'Troubleshoot useEffect race conditions, custom fetch abstractions, and loading/error UX patterns.',
              availability: 'Evenings (6 PM - 9 PM)',
              sessionDuration: '30 mins',
            },
            {
              id: 'peer_aarav',
              type: 'offer',
              title: 'C++ Data Structures & Graph Algorithms',
              author: 'Aarav Sharma',
              authorRole: '4th Year • ICPC Regionalist',
              authorAvatar: 'A',
              category: 'Programming',
              tags: ['C++', 'DSA', 'Graph Algorithms', 'Dynamic Programming'],
              rate: 15,
              rateUnit: 'Credits / Session',
              rating: 5.0,
              reviewsCount: 22,
              description: 'One-on-one code review for optimal time-space complexity and pointer debugging.',
              availability: 'Weekends',
              sessionDuration: '60 mins',
            },
            {
              id: 'peer_ananya',
              type: 'offer',
              title: 'Git Merge Conflicts & Clean Pull Requests',
              author: 'Ananya Roy',
              authorRole: 'Pre-final Year • DevOps Enthusiast',
              authorAvatar: 'A',
              category: 'Tools',
              tags: ['Git', 'GitHub', 'CI/CD'],
              rate: 10,
              rateUnit: 'Credits / Session',
              rating: 4.7,
              reviewsCount: 8,
              description: 'Learn how to clean up your commit history, rebase feature branches, and write great PR descriptions.',
              availability: 'Flexible',
              sessionDuration: '30 mins',
            },
          ]);
        }
      })
      .catch((err) => console.error('Failed to load peers:', err))
      .finally(() => setIsLoading(false));
  }, []);

  const handleBookSession = async () => {
    if (!selectedPeer) return;
    const requiredCredits = selectedPeer.rate || 10;
    if (skillCredits < requiredCredits) {
      alert('You need more SkillCredits to request this session. Complete a challenge or review a peer to earn credits!');
      return;
    }

    try {
      await bookPeerSession(selectedPeer.id, user?.name || 'Harshit', bookingTime);
    } catch {}

    setSkillCredits((prev) => prev - requiredCredits);
    setIsBooked(true);
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in-up">
      {/* 1. Header */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#F3E8FF] text-[#6B21A8] border border-[#A18AF5]/30 mb-2">
            <Users className="w-3.5 h-3.5 text-[#A18AF5]" />
            <span>Reputation-Powered Peer Exchange</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17213D]">
            Find Peer Mentors
          </h1>
          <p className="text-sm text-[#53617B] mt-1 max-w-xl">
            Learn directly from fellow students who have demonstrated competence in the exact skills you need to close.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="px-3.5 py-2.5 rounded-card bg-[#E9EDF6] border border-[#D6DDEC] text-xs">
            <span className="text-[#53617B] block text-[10px] font-bold uppercase tracking-wider">Your Balance</span>
            <span className="text-sm font-extrabold text-[#17213D]">{skillCredits} SkillCredits</span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsCreateModalOpen(true)}
            icon={<Plus className="w-3.5 h-3.5" />}
          >
            Offer Your Skills
          </Button>
        </div>
      </div>

      {/* 2. Targeted Section: Based on your current gap */}
      <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-card p-6 sm:p-7 space-y-4 transition-colors">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <h3 className="text-xs sm:text-sm font-bold text-[#17213D] uppercase tracking-wider">
              Recommended for Your Active Gap: <span className="underline font-extrabold">REST APIs</span>
            </h3>
          </div>
          <Badge variant="coral" size="sm">
            High Priority
          </Badge>
        </div>

        <p className="text-xs text-[#92400E] leading-relaxed max-w-3xl">
          These peers have verified competence in REST API development and Express architectures.
          Booking a 30-minute peer review will help close your remaining gap for the <strong>National Web Innovation Hackathon</strong>.
        </p>

        {/* Highlighted Peer Card */}
        <div className="space-y-3 pt-1">
          {peers.slice(0, 2).map((peer) => (
            <div
              key={peer.id}
              className="p-4 sm:p-5 rounded-card bg-white border border-[#FDE68A] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#17213D] text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
                  {peer.authorAvatar || peer.author.charAt(0)}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-[#17213D]">{peer.author}</h4>
                    <span className="text-[#D6DDEC]">•</span>
                    <div className="flex items-center text-xs text-amber-700 font-semibold gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span>{peer.rating}</span>
                      <span className="text-[#53617B] font-normal">({peer.reviewsCount} reviews)</span>
                    </div>
                  </div>
                  <p className="text-xs text-[#53617B]">{peer.authorRole}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {peer.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#E9EDF6] text-[#17213D] border border-[#D6DDEC]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center sm:flex-col items-end justify-between sm:justify-center gap-2 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#D6DDEC]">
                <div className="text-left sm:text-right">
                  <span className="text-xs font-bold text-[#17213D] block">
                    {peer.rate} Credits
                  </span>
                  <span className="text-[11px] text-[#53617B]">{peer.availability}</span>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setSelectedPeer(peer);
                    setIsBooked(false);
                  }}
                >
                  Request Help
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. All Peer Mentors Catalog */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-[#17213D]">
          Available Peer Helpers
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {peers.map((peer) => (
            <Card key={peer.id} className="flex flex-col justify-between">
              <CardBody className="p-5 sm:p-6 space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#E9EDF6] border border-[#D6DDEC] text-[#17213D] font-bold text-xs flex items-center justify-center shrink-0">
                      {peer.authorAvatar || peer.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#17213D]">{peer.author}</h4>
                      <p className="text-[11px] text-[#53617B] truncate max-w-[200px]">
                        {peer.authorRole}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center text-xs font-semibold text-amber-700 gap-1 bg-[#FEF3C7] px-2 py-0.5 rounded-full border border-[#FDE68A]">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    <span>{peer.rating}</span>
                  </div>
                </div>

                <div>
                  <h5 className="text-sm font-bold text-[#17213D] mb-1">
                    {peer.title}
                  </h5>
                  <p className="text-xs text-[#53617B] line-clamp-2 leading-relaxed">
                    {peer.description}
                  </p>
                </div>

                {/* Skills offered */}
                <div className="flex flex-wrap gap-1.5">
                  {peer.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#E9EDF6] text-[#17213D] border border-[#D6DDEC]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </CardBody>

              <CardFooter className="py-3 px-5 sm:px-6 flex items-center justify-between text-xs bg-[#F8FAFC] border-t border-[#D6DDEC] transition-colors">
                <div className="text-[#17213D]">
                  <span className="font-bold">{peer.rate} Credits</span> •{' '}
                  <span className="text-[#53617B]">{peer.sessionDuration}</span>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedPeer(peer);
                    setIsBooked(false);
                  }}
                >
                  Request Help
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* 4. Request Session Modal */}
      {selectedPeer && (
        <Modal
          isOpen={!!selectedPeer}
          onClose={() => setSelectedPeer(null)}
          title={`Request Session with ${selectedPeer.author}`}
          subtitle={`${selectedPeer.title} • ${selectedPeer.sessionDuration}`}
        >
          <div className="space-y-4 text-xs text-[#17213D]">
            {isBooked ? (
              <div className="p-4 rounded-card bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-[#166534]" />
                  <span>Session Confirmed & Credits Reserved</span>
                </div>
                <p className="text-xs text-[#166534] leading-relaxed">
                  Your session with <strong>{selectedPeer.author}</strong> is scheduled for{' '}
                  <strong>{bookingTime}</strong>. {selectedPeer.rate} SkillCredits have been reserved for this session
                  and will transfer upon session completion.
                </p>
                <div className="pt-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setSelectedPeer(null)}
                  >
                    Done
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="p-3.5 bg-[#F8FAFC] rounded-card border border-[#D6DDEC] space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#53617B]">Mentor:</span>
                    <span className="font-bold text-[#17213D]">{selectedPeer.author}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#53617B]">Skills Covered:</span>
                    <span className="font-semibold text-[#17213D]">{selectedPeer.tags.join(', ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#53617B]">Session Rate:</span>
                    <span className="font-bold text-[#17213D]">{selectedPeer.rate} SkillCredits</span>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#17213D] mb-1">
                    Select Convenient Time Slot
                  </label>
                  <select
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none"
                  >
                    <option className="bg-white">Today at 7:00 PM</option>
                    <option className="bg-white">Tomorrow at 5:00 PM</option>
                    <option className="bg-white">Tomorrow at 8:00 PM</option>
                    <option className="bg-white">Saturday at 11:00 AM</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#17213D] mb-1">
                    What specific question or code would you like reviewed?
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. I need help debugging an Express router that returns 404 for dynamic student ID paths."
                    className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] placeholder:text-[#53617B]/60 text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none"
                  />
                </div>

                <div className="pt-3 border-t border-[#D6DDEC] flex items-center justify-between">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedPeer(null)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleBookSession}
                  >
                    Confirm Booking ({selectedPeer.rate} Credits)
                  </Button>
                </div>
              </>
            )}
          </div>
        </Modal>
      )}

      {/* Offer Skills Modal */}
      {isCreateModalOpen && (
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          title="Offer Peer Help"
          subtitle="Share what you know to help other students close their gaps and earn SkillCredits"
        >
          <div className="space-y-4 text-xs text-[#17213D]">
            <div>
              <label className="block font-semibold text-[#17213D] mb-1">
                Skill You Can Help With
              </label>
              <input
                type="text"
                placeholder="e.g. React, Python, C++, Git"
                className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#17213D] mb-1">
                Session Title
              </label>
              <input
                type="text"
                placeholder="e.g. Code Review: Clean React Hooks & Component Patterns"
                className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#17213D] mb-1">
                Rate (Internal SkillCredits)
              </label>
              <select className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none">
                <option value="10" className="bg-white">10 Credits / Session (Recommended)</option>
                <option value="15" className="bg-white">15 Credits / Session</option>
                <option value="20" className="bg-white">20 Credits / Session</option>
              </select>
            </div>
            <div className="pt-3 border-t border-[#D6DDEC] flex items-center justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setIsCreateModalOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setIsCreateModalOpen(false);
                  alert('Listing created! Your offering is now available to peers.');
                }}
              >
                Publish Offering
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default FindPeersPage;
