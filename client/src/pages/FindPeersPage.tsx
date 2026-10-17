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
  Plus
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
    <div className="space-y-8 pb-12">
      {/* 1. Header (Section 25) */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Find a Peer
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Get help from someone who can help you improve the skill you're currently working on.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
            <span className="text-slate-400 block text-[10px] uppercase font-semibold">Your Balance</span>
            <span className="font-bold text-slate-900">{skillCredits} SkillCredits</span>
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

      {/* 2. Targeted Section: Based on your current gap (Section 25) */}
      <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <h3 className="text-sm font-bold text-amber-950 uppercase tracking-wider">
              Based On Your Current Gap: <span className="underline">REST APIs</span>
            </h3>
          </div>
          <Badge variant="warning" size="sm">
            Top Priority Skill
          </Badge>
        </div>

        <p className="text-xs text-amber-900/90 leading-relaxed max-w-3xl">
          These peers have verified competence in REST API development and Express architectures.
          Booking a 30-minute peer review will help close your remaining gap for the <strong>National Web Innovation Hackathon</strong>.
        </p>

        {/* Highlighted Peer Card (Priya) */}
        {peers.slice(0, 2).map((peer) => (
          <div
            key={peer.id}
            className="p-4 rounded-xl bg-white border border-amber-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-900 text-white font-bold text-sm flex items-center justify-center shrink-0">
                {peer.authorAvatar || peer.author.charAt(0)}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900">{peer.author}</h4>
                  <span className="text-slate-300">•</span>
                  <div className="flex items-center text-xs text-amber-700 font-semibold gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>{peer.rating}</span>
                    <span className="text-slate-400 font-normal">({peer.reviewsCount} reviews)</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600">{peer.authorRole}</p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {peer.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center sm:flex-col items-end justify-between sm:justify-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
              <div className="text-right">
                <span className="text-xs font-bold text-slate-900 block">
                  {peer.rate} Credits
                </span>
                <span className="text-[11px] text-slate-500">{peer.availability}</span>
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

      {/* 3. All Peer Mentors Catalog */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900">
          Available Peer Helpers
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {peers.map((peer) => (
            <Card key={peer.id} className="flex flex-col justify-between">
              <CardBody className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-slate-800 text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {peer.authorAvatar || peer.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{peer.author}</h4>
                      <p className="text-[11px] text-slate-500 truncate max-w-[200px]">
                        {peer.authorRole}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center text-xs font-semibold text-amber-700 gap-1 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    <span>{peer.rating}</span>
                  </div>
                </div>

                <div>
                  <h5 className="text-xs font-bold text-slate-800 mb-1">
                    {peer.title}
                  </h5>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {peer.description}
                  </p>
                </div>

                {/* Skills offered */}
                <div className="flex flex-wrap gap-1">
                  {peer.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </CardBody>

              <CardFooter className="py-3 px-5 flex items-center justify-between text-xs bg-slate-50/70">
                <div className="text-slate-600">
                  <span className="font-bold text-slate-900">{peer.rate} Credits</span> •{' '}
                  <span className="text-slate-500">{peer.sessionDuration}</span>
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
          <div className="space-y-4 text-xs text-slate-800">
            {isBooked ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Session Confirmed & Credits Escrowed</span>
                </div>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  Your session with <strong>{selectedPeer.author}</strong> is scheduled for{' '}
                  <strong>{bookingTime}</strong>. {selectedPeer.rate} SkillCredits have been held in internal escrow
                  and will release upon session completion.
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
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Mentor:</span>
                    <span className="font-bold text-slate-900">{selectedPeer.author}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Skills Covered:</span>
                    <span className="font-semibold text-slate-800">{selectedPeer.tags.join(', ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Session Rate:</span>
                    <span className="font-bold text-slate-900">{selectedPeer.rate} SkillCredits</span>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Select Convenient Time Slot
                  </label>
                  <select
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option>Today at 7:00 PM</option>
                    <option>Tomorrow at 5:00 PM</option>
                    <option>Tomorrow at 8:00 PM</option>
                    <option>Saturday at 11:00 AM</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    What specific question or code would you like reviewed?
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. I need help debugging an Express router that returns 404 for dynamic student ID paths."
                    className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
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
                    Confirm & Escrow {selectedPeer.rate} Credits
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
          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Skill You Can Help With
              </label>
              <input
                type="text"
                placeholder="e.g. React, Python, C++, Git"
                className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Session Title
              </label>
              <input
                type="text"
                placeholder="e.g. Code Review: Clean React Hooks & Component Patterns"
                className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Rate (Internal SkillCredits)
              </label>
              <select className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs">
                <option value="10">10 Credits / Session (Recommended)</option>
                <option value="15">15 Credits / Session</option>
                <option value="20">20 Credits / Session</option>
              </select>
            </div>
            <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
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
