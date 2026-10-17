import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  GraduationCap,
  MapPin,
  Mail,
  Target,
  CheckCircle2,
  AlertTriangle,
  FolderGit2,
  Trophy,
  BookOpen,
  Calendar,
  ExternalLink,
  Edit3,
  Layers,
  ShieldCheck,
  Check,
  Plus
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card, { CardHeader, CardBody, CardFooter } from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import EvidenceBadge from '../components/ui/EvidenceBadge';

export const ProfilePage: React.FC = () => {
  const { user, skillCredits, updateUser } = useUser();
  const navigate = useNavigate();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || 'Harshit Sharma',
    email: user?.email || 'harshit.sharma@example.com',
    location: user?.location || 'Ghaziabad, Uttar Pradesh',
    education: user?.education || 'B.Tech Computer Science (3rd Year)',
    careerGoal: user?.careerGoal || 'Full-Stack Software Engineer',
  });

  const handleSaveProfile = () => {
    updateUser(formData);
    setIsEditModalOpen(false);
  };

  // Structured Profile Strength Checklist (Section 27)
  const strengthChecklist = [
    { label: 'Basic profile information', status: 'complete' },
    { label: 'Core technical skills mapped (6 skills)', status: 'complete' },
    { label: 'Demonstrated project evidence linked', status: 'complete' },
    { label: 'Complete timed coding challenge', status: 'gap', actionText: 'Take Challenge', route: '/challenges' },
    { label: 'Receive mentor / peer code review', status: 'gap', actionText: 'Find Peer', route: '/peers' },
  ];

  const verifiedProjects = [
    {
      title: 'Student Command Dashboard',
      category: 'Web Application',
      date: 'Sep 2026',
      description: 'Engineered responsive React interface with modular routing, custom context, and strict Tailwind design system tokens.',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'State Management'],
      repoUrl: 'https://github.com/ABESAbhishek/BharatSkill-Nexus',
      evidenceStatus: 'Verified',
    },
    {
      title: 'Academic Huffman File Compressor',
      category: 'Systems / Algorithms',
      date: 'Aug 2026',
      description: 'Implemented lossless data compression algorithm in C++ with custom binary tree parser and bitwise stream manipulation.',
      skills: ['C++', 'DSA', 'Algorithms'],
      repoUrl: 'https://github.com/example/huffman-cpp',
      evidenceStatus: 'Verified',
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* 1. Profile Hero Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <div className="w-16 h-16 rounded-full bg-slate-900 text-white font-bold text-2xl flex items-center justify-center shrink-0 shadow-sm">
            {user?.name?.charAt(0) || 'H'}
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {user?.name || 'Harshit Sharma'}
              </h2>
              <Badge variant="success" size="sm" icon={<CheckCircle2 className="w-3 h-3" />}>
                Verified Candidate
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-slate-500">
              <span className="flex items-center gap-1 font-medium text-slate-700">
                <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                {user?.education || 'B.Tech Computer Science (3rd Year)'}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {user?.location || 'Ghaziabad, India'}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                {user?.email || 'harshit@example.com'}
              </span>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs">
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                Career Goal:
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 font-semibold">
                {user?.careerGoal || 'Full-Stack Software Engineer'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditModalOpen(true)}
            icon={<Edit3 className="w-3.5 h-3.5" />}
          >
            Edit Profile
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/opportunities')}
          >
            View Matches
          </Button>
        </div>
      </div>

      {/* 2. Profile Strength Checklist (Section 27: NO meaningless percentages!) */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Profile Strength & Readiness Evidence
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Opportunities evaluate demonstrated proof over unverified claims.
            </p>
          </div>
          <Badge variant="brand" size="sm">
            3 of 5 Benchmarks Met
          </Badge>
        </div>

        <div className="space-y-2">
          {strengthChecklist.map((item, idx) => {
            const isComplete = item.status === 'complete';
            return (
              <div
                key={idx}
                className={`p-3 rounded-lg border text-xs flex items-center justify-between gap-3 ${
                  isComplete
                    ? 'bg-slate-50/70 border-slate-200 text-slate-700'
                    : 'bg-amber-50/50 border-amber-200 text-amber-950'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {isComplete ? (
                    <Check className="w-4 h-4 text-emerald-600 stroke-[2.5]" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                  )}
                  <span className={isComplete ? 'font-medium' : 'font-semibold'}>
                    {item.label}
                  </span>
                </div>

                {!isComplete && item.actionText && (
                  <button
                    onClick={() => navigate(item.route)}
                    className="text-xs font-semibold text-blue-600 hover:underline shrink-0"
                  >
                    {item.actionText} →
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Skills & Evidence Badges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skills mapped */}
        <Card>
          <CardHeader
            title="Demonstrated Skills"
            subtitle="Categorized competencies with evidence confidence"
            action={
              <button
                onClick={() => navigate('/skills')}
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                All Skills →
              </button>
            }
          />
          <CardBody className="space-y-3">
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                <div>
                  <span className="font-bold text-slate-900 block">React</span>
                  <span className="text-[11px] text-slate-500">Intermediate • 4 Pieces of Evidence</span>
                </div>
                <Badge variant="success" size="sm">High Confidence</Badge>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                <div>
                  <span className="font-bold text-slate-900 block">C++ & DSA</span>
                  <span className="text-[11px] text-slate-500">Intermediate • 3 Challenges Verified</span>
                </div>
                <Badge variant="success" size="sm">High Confidence</Badge>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-amber-50/60 border border-amber-200">
                <div>
                  <span className="font-bold text-amber-950 block">REST APIs</span>
                  <span className="text-[11px] text-amber-800">Beginner • 1 Evidence (Active Gap)</span>
                </div>
                <Badge variant="warning" size="sm">Developing</Badge>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Verified Projects */}
        <Card>
          <CardHeader
            title="Verified Projects"
            subtitle="Production applications backing your skill profile"
            action={
              <button
                onClick={() => navigate('/skills')}
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Add Project +
              </button>
            }
          />
          <CardBody className="space-y-3">
            {verifiedProjects.map((proj) => (
              <div
                key={proj.title}
                className="p-3.5 rounded-lg border border-slate-200 space-y-2 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h5 className="font-bold text-slate-900">{proj.title}</h5>
                    <p className="text-[11px] text-slate-500">{proj.category} • {proj.date}</p>
                  </div>
                  <Badge variant="brand" size="sm">
                    {proj.evidenceStatus}
                  </Badge>
                </div>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  {proj.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {proj.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-700"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title="Edit Student Profile"
          subtitle="Update your contact, institutional credentials, and target ambitions"
        >
          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">College & Degree</label>
              <input
                type="text"
                value={formData.education}
                onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Career Goal / Target Role</label>
              <input
                type="text"
                value={formData.careerGoal}
                onChange={(e) => setFormData({ ...formData, careerGoal: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs"
              />
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setIsEditModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleSaveProfile}>
                Save Changes
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ProfilePage;
