import React, { useState, useEffect } from 'react';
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
  Plus,
  Sparkles,
  Award,
  Star
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import { CertificateCredential } from '../types/api';
import { fetchCredentials } from '../services/api';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card, { CardHeader, CardBody, CardFooter } from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import EvidenceBadge from '../components/ui/EvidenceBadge';

export const ProfilePage: React.FC = () => {
  const { user, skillCredits, updateUser } = useUser();
  const navigate = useNavigate();

  const [featuredCredentials, setFeaturedCredentials] = useState<CertificateCredential[]>([]);
  const [isLoadingFeatured, setIsLoadingFeatured] = useState(true);

  useEffect(() => {
    setIsLoadingFeatured(true);
    fetchCredentials({ userId: user?.id || 'bsn_demo_student_01', featured: true })
      .then(res => {
        if (res.data) setFeaturedCredentials(res.data);
      })
      .catch(err => console.error('Failed to load featured credentials:', err))
      .finally(() => setIsLoadingFeatured(false));
  }, [user]);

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

  // Structured Profile Strength Checklist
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
    <div className="space-y-8 pb-12 animate-fade-in-up">
      {/* 1. Profile Hero Card */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-start justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
          <div className="w-16 h-16 rounded-full bg-[#17213D] text-white font-bold text-2xl flex items-center justify-center shrink-0 shadow-md">
            {user?.name?.charAt(0) || 'H'}
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17213D]">
                {user?.name || 'Harshit Sharma'}
              </h1>
              <Badge variant="success" size="sm" icon={<CheckCircle2 className="w-3.5 h-3.5" />}>
                Verified Candidate
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-y-1.5 gap-x-3 text-xs text-[#53617B]">
              <span className="flex items-center gap-1.5 font-medium text-[#17213D]">
                <GraduationCap className="w-3.5 h-3.5 text-[#657BFA]" />
                {user?.education || 'B.Tech Computer Science (3rd Year)'}
              </span>
              <span className="text-[#D6DDEC]">•</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#53617B]" />
                {user?.location || 'Ghaziabad, India'}
              </span>
              <span className="text-[#D6DDEC]">•</span>
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#53617B]" />
                {user?.email || 'harshit@example.com'}
              </span>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs">
              <span className="text-[#53617B] font-bold uppercase tracking-wider text-[10px]">
                Target Ambition:
              </span>
              <span className="px-3 py-1 rounded-full bg-[#DDE2FF] text-[#657BFA] border border-[#657BFA]/30 font-semibold">
                {user?.careerGoal || 'Full-Stack Software Engineer'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-start">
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

      {/* 2. Profile Strength Checklist */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#17213D]">
              Profile Strength & Readiness Evidence
            </h2>
            <p className="text-xs text-[#53617B] mt-0.5">
              Opportunities evaluate demonstrated proof over unverified claims.
            </p>
          </div>
          <Badge variant="brand" size="sm">
            3 of 5 Benchmarks Met
          </Badge>
        </div>

        <div className="space-y-2.5">
          {strengthChecklist.map((item, idx) => {
            const isComplete = item.status === 'complete';
            return (
              <div
                key={idx}
                className={`p-3.5 rounded-card border text-xs flex items-center justify-between gap-3 transition-colors ${
                  isComplete
                    ? 'bg-[#E9EDF6]/40 border-[#D6DDEC] text-[#17213D]'
                    : 'bg-[#FFF3ED]/60 border-[#FF986B]/30 text-[#17213D]'
                }`}
              >
                <div className="flex items-center gap-3">
                  {isComplete ? (
                    <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 border border-emerald-300">
                      <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 rounded-full bg-[#FFF3ED] flex items-center justify-center shrink-0 border border-[#FF986B]/30">
                      <AlertTriangle className="w-3.5 h-3.5 text-[#FF986B]" />
                    </div>
                  )}
                  <span className={isComplete ? 'font-medium' : 'font-bold'}>
                    {item.label}
                  </span>
                </div>

                {!isComplete && item.actionText && (
                  <button
                    onClick={() => navigate(item.route)}
                    className="text-xs font-bold text-[#657BFA] hover:underline shrink-0 transition-colors"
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
                className="text-xs font-bold text-[#657BFA] hover:underline"
              >
                All Skills →
              </button>
            }
          />
          <CardBody className="space-y-3">
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-3 rounded-card bg-[#E9EDF6]/40 border border-[#D6DDEC]">
                <div>
                  <span className="font-bold text-[#17213D] block">React</span>
                  <span className="text-[11px] text-[#53617B]">Intermediate • 4 Pieces of Evidence</span>
                </div>
                <Badge variant="success" size="sm">High Confidence</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-card bg-[#E9EDF6]/40 border border-[#D6DDEC]">
                <div>
                  <span className="font-bold text-[#17213D] block">C++ & DSA</span>
                  <span className="text-[11px] text-[#53617B]">Intermediate • 3 Challenges Verified</span>
                </div>
                <Badge variant="success" size="sm">High Confidence</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-card bg-[#FFF3ED]/60 border border-[#FF986B]/30">
                <div>
                  <span className="font-bold text-[#17213D] block">REST APIs</span>
                  <span className="text-[11px] text-[#53617B]">Beginner • 1 Evidence (Active Gap)</span>
                </div>
                <Badge variant="coral" size="sm">Developing</Badge>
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
                className="text-xs font-bold text-[#657BFA] hover:underline"
              >
                Add Project +
              </button>
            }
          />
          <CardBody className="space-y-3.5">
            {verifiedProjects.map((proj) => (
              <div
                key={proj.title}
                className="p-4 rounded-card border border-[#D6DDEC] bg-[#E9EDF6]/30 space-y-2 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-[#17213D]">{proj.title}</h4>
                    <p className="text-[11px] text-[#53617B]">{proj.category} • {proj.date}</p>
                  </div>
                  <Badge variant="brand" size="sm">
                    {proj.evidenceStatus}
                  </Badge>
                </div>
                <p className="text-[#53617B] leading-relaxed text-[11px]">
                  {proj.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {proj.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded text-[10px] font-medium bg-white text-[#17213D] border border-[#D6DDEC]"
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

      {/* 4. Featured Verified Portfolio & Credentials */}
      <Card>
        <CardHeader
          title="Featured Credentials & Portfolio"
          subtitle="Verified certifications, badges, and contest proofs showcased on your public profile"
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/vault')}
              icon={<Award className="w-3.5 h-3.5 text-[#657BFA]" />}
            >
              Manage in Vault
            </Button>
          }
        />
        <CardBody>
          {isLoadingFeatured ? (
            <div className="py-6 text-center text-xs text-[#53617B]">
              Loading featured credentials...
            </div>
          ) : featuredCredentials.length === 0 ? (
            <div className="p-6 text-center rounded-xl bg-[#E9EDF6]/40 border border-dashed border-[#D6DDEC] space-y-2">
              <Award className="w-8 h-8 mx-auto text-[#53617B]/60" />
              <h4 className="text-xs font-bold text-[#17213D]">No credentials showcased on profile yet</h4>
              <p className="text-[11px] text-[#53617B] max-w-md mx-auto">
                Open your Certificate Vault and click the star icon on any certificate, badge, or coding achievement to showcase it here.
              </p>
              <div className="pt-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('/vault')}
                >
                  Open Certificate Vault
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredCredentials.map((cred) => {
                const isVerified = cred.verificationStatus === 'verified';
                return (
                  <div
                    key={cred.id}
                    className="p-4 rounded-xl border border-[#D6DDEC] bg-white shadow-xs space-y-2.5 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-[#E9EDF6] text-[#17213D] font-bold text-xs flex items-center justify-center shrink-0">
                            {cred.issuer.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <span className="text-[11px] font-bold text-[#53617B] block truncate max-w-[130px]">
                              {cred.issuer}
                            </span>
                            <span className="text-[10px] text-[#53617B]/80 block">
                              {cred.issueDate}
                            </span>
                          </div>
                        </div>

                        <Badge
                          variant={isVerified ? 'success' : 'neutral'}
                          size="sm"
                        >
                          {isVerified ? 'Verified' : 'Unverified'}
                        </Badge>
                      </div>

                      <h4 className="text-xs font-bold text-[#17213D] leading-snug line-clamp-2">
                        {cred.title}
                      </h4>

                      {cred.skills && cred.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {cred.skills.slice(0, 3).map((s) => (
                            <span
                              key={s}
                              className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-[#E9EDF6] text-[#17213D]"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-2 border-t border-[#D6DDEC] flex items-center justify-between text-xs">
                      <span className="text-[10px] font-semibold text-amber-700 flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                        <span>Showcased</span>
                      </span>

                      <a
                        href={cred.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-bold text-[#657BFA] hover:underline inline-flex items-center gap-1"
                      >
                        <span>View Proof</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardBody>
      </Card>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title="Edit Student Profile"
          subtitle="Update your contact, institutional credentials, and target ambitions"
        >
          <div className="space-y-4 text-xs text-[#17213D]">
            <div>
              <label className="block font-semibold mb-1">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-accent-blue/30 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-accent-blue/30 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">College & Degree</label>
              <input
                type="text"
                value={formData.education}
                onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-accent-blue/30 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-accent-blue/30 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Career Goal / Target Role</label>
              <input
                type="text"
                value={formData.careerGoal}
                onChange={(e) => setFormData({ ...formData, careerGoal: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-accent-blue/30 focus:outline-none"
              />
            </div>

            <div className="pt-3 border-t border-[#D6DDEC] flex items-center justify-end gap-2">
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
