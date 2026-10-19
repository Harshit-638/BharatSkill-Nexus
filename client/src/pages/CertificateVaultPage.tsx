import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Search,
  Filter,
  Plus,
  ExternalLink,
  Star,
  Edit3,
  Trash2,
  BookOpen,
  Sparkles,
  Trophy,
  Code2,
  Check,
  X,
  ChevronRight,
  Info,
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import { 
  CertificateCredential, 
  CourseListing, 
  UserCourseProgress,
  CredentialCategory,
  VerificationStatus,
  LearningPlanStatus
} from '../types/api';
import { 
  fetchCredentials, 
  createCertificateCredential, 
  updateCertificateCredential, 
  deleteCertificateCredential, 
  toggleFeaturedCredential,
  fetchCourses,
  fetchUserLearningPlan,
  saveCourseLearningProgress 
} from '../services/api';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card, { CardBody, CardFooter } from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import EmptyState from '../components/ui/EmptyState';

const SUPPORTED_ISSUERS = [
  'freeCodeCamp',
  'Coursera',
  'edX',
  'NPTEL / SWAYAM',
  'Udemy',
  'upGrad',
  'AWS',
  'Microsoft Learn',
  'Google',
  'Cisco Networking Academy',
  'HackerRank',
  'LeetCode',
  'CodeChef',
  'GeeksforGeeks',
  'Other'
];

export const CertificateVaultPage: React.FC = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  // Navigation tab
  const [activeTab, setActiveTab] = useState<'all' | 'certificates' | 'coding' | 'courses' | 'learning_plan'>('all');

  // Credentials state
  const [credentials, setCredentials] = useState<CertificateCredential[]>([]);
  const [isLoadingCredentials, setIsLoadingCredentials] = useState(true);

  // Courses state
  const [courses, setCourses] = useState<CourseListing[]>([]);
  const [isLoadingCourses, setIsLoadingCourses] = useState(false);

  // User learning plan state
  const [learningPlan, setLearningPlan] = useState<UserCourseProgress[]>([]);
  const [isLoadingPlan, setIsLoadingPlan] = useState(false);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIssuer, setSelectedIssuer] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedVerification, setSelectedVerification] = useState('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'title'>('newest');

  // Courses filters
  const [courseSearch, setCourseSearch] = useState('');
  const [selectedCourseProvider, setSelectedCourseProvider] = useState('all');
  const [selectedCourseDifficulty, setSelectedCourseDifficulty] = useState('all');
  const [freeCourseOnly, setFreeCourseOnly] = useState(false);
  const [freeCertOnly, setFreeCertOnly] = useState(false);

  // Modal states
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingCredential, setEditingCredential] = useState<CertificateCredential | null>(null);
  const [selectedDetailCredential, setSelectedDetailCredential] = useState<CertificateCredential | null>(null);
  const [deletingCredentialId, setDeletingCredentialId] = useState<string | null>(null);

  // Course tracking modal
  const [trackingCourse, setTrackingCourse] = useState<CourseListing | null>(null);
  const [trackStatus, setTrackStatus] = useState<LearningPlanStatus>('planned');
  const [trackTargetDate, setTrackTargetDate] = useState('');
  const [trackProgressPercent, setTrackProgressPercent] = useState<number>(0);
  const [trackNotes, setTrackNotes] = useState('');

  // Form input state
  const [formTitle, setFormTitle] = useState('');
  const [formIssuer, setFormIssuer] = useState(SUPPORTED_ISSUERS[0]);
  const [formCustomIssuer, setFormCustomIssuer] = useState('');
  const [formCategory, setFormCategory] = useState<CredentialCategory>('course_certificate');
  const [formCourseName, setFormCourseName] = useState('');
  const [formIssueDate, setFormIssueDate] = useState(new Date().toISOString().split('T')[0]);
  const [formExpiryDate, setFormExpiryDate] = useState('');
  const [formSkillsInput, setFormSkillsInput] = useState('');
  const [formCredentialUrl, setFormCredentialUrl] = useState('');
  const [formCredentialId, setFormCredentialId] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formFeatured, setFormFeatured] = useState(false);
  const [formVerificationStatus, setFormVerificationStatus] = useState<VerificationStatus>('unverified');
  const [formErrorMessage, setFormErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. Load Credentials
  const loadCredentials = () => {
    setIsLoadingCredentials(true);
    fetchCredentials({ userId: user?.id || 'bsn_demo_student_01' })
      .then((res) => {
        if (res.data) setCredentials(res.data);
      })
      .catch((err) => console.error('Failed to load credentials:', err))
      .finally(() => setIsLoadingCredentials(false));
  };

  // 2. Load Courses
  const loadCourses = () => {
    setIsLoadingCourses(true);
    fetchCourses()
      .then((res) => {
        if (res.data) setCourses(res.data);
      })
      .catch((err) => console.error('Failed to load courses:', err))
      .finally(() => setIsLoadingCourses(false));
  };

  // 3. Load Learning Plan
  const loadLearningPlan = () => {
    setIsLoadingPlan(true);
    fetchUserLearningPlan(user?.id || 'bsn_demo_student_01')
      .then((res) => {
        if (res.data) setLearningPlan(res.data);
      })
      .catch((err) => console.error('Failed to load learning plan:', err))
      .finally(() => setIsLoadingPlan(false));
  };

  useEffect(() => {
    loadCredentials();
    loadCourses();
    loadLearningPlan();
  }, [user]);

  // Open Form Modal for Create
  const handleOpenCreateModal = (presetCategory?: CredentialCategory) => {
    setEditingCredential(null);
    setFormTitle('');
    setFormIssuer(presetCategory === 'coding_achievement' ? 'HackerRank' : SUPPORTED_ISSUERS[0]);
    setFormCustomIssuer('');
    setFormCategory(presetCategory || 'course_certificate');
    setFormCourseName('');
    setFormIssueDate(new Date().toISOString().split('T')[0]);
    setFormExpiryDate('');
    setFormSkillsInput('');
    setFormCredentialUrl('');
    setFormCredentialId('');
    setFormDescription('');
    setFormFeatured(false);
    setFormVerificationStatus('unverified');
    setFormErrorMessage('');
    setIsFormModalOpen(true);
  };

  // Open Form Modal for Edit
  const handleOpenEditModal = (cred: CertificateCredential) => {
    setEditingCredential(cred);
    setFormTitle(cred.title);
    if (SUPPORTED_ISSUERS.includes(cred.issuer)) {
      setFormIssuer(cred.issuer);
      setFormCustomIssuer('');
    } else {
      setFormIssuer('Other');
      setFormCustomIssuer(cred.issuer);
    }
    setFormCategory(cred.category);
    setFormCourseName(cred.courseName || '');
    setFormIssueDate(cred.issueDate || '');
    setFormExpiryDate(cred.expiryDate || '');
    setFormSkillsInput(cred.skills.join(', '));
    setFormCredentialUrl(cred.credentialUrl || '');
    setFormCredentialId(cred.credentialId || '');
    setFormDescription(cred.description || '');
    setFormFeatured(cred.featured);
    setFormVerificationStatus(cred.verificationStatus);
    setFormErrorMessage('');
    setIsFormModalOpen(true);
  };

  // Save Credential
  const handleSaveCredential = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrorMessage('');

    if (!formTitle.trim()) return setFormErrorMessage('Title is required');
    const finalIssuer = formIssuer === 'Other' ? formCustomIssuer.trim() : formIssuer;
    if (!finalIssuer) return setFormErrorMessage('Please specify the issuing platform or organization');
    if (!formCredentialUrl.trim()) return setFormErrorMessage('Credential URL is required');
    if (!formCredentialUrl.trim().startsWith('http://') && !formCredentialUrl.trim().startsWith('https://')) {
      return setFormErrorMessage('Credential URL must begin with http:// or https://');
    }
    if (formExpiryDate.trim() && formIssueDate.trim()) {
      if (new Date(formExpiryDate.trim()).getTime() < new Date(formIssueDate.trim()).getTime()) {
        return setFormErrorMessage('Expiry date cannot be earlier than issue date');
      }
    }

    const skills = formSkillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    setIsSubmitting(true);
    try {
      const payload: Partial<CertificateCredential> = {
        userId: user?.id || 'bsn_demo_student_01',
        title: formTitle.trim(),
        issuer: finalIssuer,
        category: formCategory,
        courseName: formCourseName.trim() || undefined,
        issueDate: formIssueDate || new Date().toISOString().split('T')[0],
        expiryDate: formExpiryDate.trim() || null,
        skills,
        credentialUrl: formCredentialUrl.trim(),
        credentialId: formCredentialId.trim() || null,
        description: formDescription.trim() || undefined,
        featured: formFeatured,
        verificationStatus: formVerificationStatus,
      };

      if (editingCredential) {
        const res = await updateCertificateCredential(editingCredential.id, payload);
        if (res.data) {
          setCredentials((prev) => prev.map((c) => (c.id === editingCredential.id ? res.data! : c)));
        }
      } else {
        const res = await createCertificateCredential(payload);
        if (res.data) {
          setCredentials((prev) => [res.data!, ...prev]);
        }
      }
      setIsFormModalOpen(false);
    } catch (err: any) {
      setFormErrorMessage(err?.message || 'Failed to save credential');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete Credential
  const handleConfirmDelete = async () => {
    if (!deletingCredentialId) return;
    try {
      await deleteCertificateCredential(deletingCredentialId);
      setCredentials((prev) => prev.filter((c) => c.id !== deletingCredentialId));
      setDeletingCredentialId(null);
      if (selectedDetailCredential?.id === deletingCredentialId) {
        setSelectedDetailCredential(null);
      }
    } catch (err: any) {
      alert(`Failed to delete: ${err?.message || err}`);
    }
  };

  // Toggle Featured
  const handleToggleFeatured = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const res = await toggleFeaturedCredential(id);
      if (res.data) {
        setCredentials((prev) => prev.map((c) => (c.id === id ? res.data! : c)));
      }
    } catch (err: any) {
      console.error('Failed to toggle featured:', err);
    }
  };

  // Open Course Tracking Modal
  const handleOpenTrackCourseModal = (course: CourseListing) => {
    setTrackingCourse(course);
    const existing = learningPlan.find((p) => p.courseId === course.id);
    if (existing) {
      setTrackStatus(existing.status);
      setTrackTargetDate(existing.targetCompletionDate || '');
      setTrackProgressPercent(existing.progressPercent || 0);
      setTrackNotes(existing.notes || '');
    } else {
      setTrackStatus('planned');
      setTrackTargetDate('');
      setTrackProgressPercent(0);
      setTrackNotes('');
    }
  };

  // Save Course Learning Progress
  const handleSaveCourseTracking = async () => {
    if (!trackingCourse) return;
    try {
      const res = await saveCourseLearningProgress({
        userId: user?.id || 'bsn_demo_student_01',
        courseId: trackingCourse.id,
        status: trackStatus,
        targetCompletionDate: trackTargetDate || null,
        progressPercent: trackProgressPercent,
        notes: trackNotes,
      });
      if (res.data) {
        setLearningPlan((prev) => {
          const idx = prev.findIndex((p) => p.courseId === trackingCourse.id);
          if (idx >= 0) {
            const updated = [...prev];
            updated[idx] = res.data!;
            return updated;
          }
          return [res.data!, ...prev];
        });
      }
      setTrackingCourse(null);
    } catch (err: any) {
      alert(`Failed to update learning plan: ${err?.message || err}`);
    }
  };

  // Filtered & Sorted Credentials
  const filteredCredentials = useMemo(() => {
    return credentials
      .filter((cred) => {
        // Tab filtering
        if (activeTab === 'certificates' && cred.category !== 'course_certificate' && cred.category !== 'professional_certification' && cred.category !== 'digital_badge') {
          return false;
        }
        if (activeTab === 'coding' && cred.category !== 'coding_achievement' && cred.category !== 'contest_achievement') {
          return false;
        }

        // Issuer filter
        if (selectedIssuer !== 'all' && cred.issuer.toLowerCase() !== selectedIssuer.toLowerCase()) {
          return false;
        }

        // Category filter
        if (selectedCategory !== 'all' && cred.category !== selectedCategory) {
          return false;
        }

        // Verification filter
        if (selectedVerification !== 'all' && cred.verificationStatus !== selectedVerification) {
          return false;
        }

        // Text search
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchesTitle = cred.title.toLowerCase().includes(q);
          const matchesIssuer = cred.issuer.toLowerCase().includes(q);
          const matchesCourse = cred.courseName?.toLowerCase().includes(q) || false;
          const matchesSkills = cred.skills.some((s) => s.toLowerCase().includes(q));
          if (!matchesTitle && !matchesIssuer && !matchesCourse && !matchesSkills) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime();
        }
        if (sortBy === 'oldest') {
          return new Date(a.issueDate).getTime() - new Date(b.issueDate).getTime();
        }
        return a.title.localeCompare(b.title);
      });
  }, [credentials, activeTab, selectedIssuer, selectedCategory, selectedVerification, searchQuery, sortBy]);

  // Filtered Courses
  const filteredCourses = useMemo(() => {
    return courses.filter((crs) => {
      if (selectedCourseProvider !== 'all' && !crs.provider.toLowerCase().includes(selectedCourseProvider.toLowerCase())) {
        return false;
      }
      if (selectedCourseDifficulty !== 'all' && crs.difficulty.toLowerCase() !== selectedCourseDifficulty.toLowerCase()) {
        return false;
      }
      if (freeCourseOnly && crs.courseCost !== 'Free') {
        return false;
      }
      if (freeCertOnly && crs.certificateAvailability !== 'Free Certificate') {
        return false;
      }
      if (courseSearch.trim()) {
        const q = courseSearch.toLowerCase().trim();
        const matchesTitle = crs.title.toLowerCase().includes(q);
        const matchesProv = crs.provider.toLowerCase().includes(q);
        const matchesDesc = crs.description.toLowerCase().includes(q);
        const matchesSkills = crs.skills.some((s) => s.toLowerCase().includes(q));
        if (!matchesTitle && !matchesProv && !matchesDesc && !matchesSkills) return false;
      }
      return true;
    });
  }, [courses, selectedCourseProvider, selectedCourseDifficulty, freeCourseOnly, freeCertOnly, courseSearch]);

  // Real-time statistics from actual state
  const totalCreds = credentials.length;
  const verifiedCount = credentials.filter((c) => c.verificationStatus === 'verified').length;
  const featuredCount = credentials.filter((c) => c.featured).length;
  const trackedCoursesCount = learningPlan.length;

  return (
    <div className="space-y-8 pb-12 animate-fade-in-up">
      {/* 1. Header Hero Card */}
      <div className="bg-white rounded-card border border-[#D6DDEC] p-6 sm:p-7 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#DDE2FF] text-[#17213D] border border-[#657BFA]/30 mb-2">
            <Award className="w-3.5 h-3.5 text-[#657BFA]" />
            <span>Verified Credential Repository & Discovery</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17213D]">
            Certificate Vault & Learning Opportunities
          </h1>
          <p className="text-sm text-[#53617B] mt-1 max-w-2xl leading-relaxed">
            Record verified course certificates, digital badges, and coding achievements. Discover verified free learning resources and showcase your proofs on your profile.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/profile')}
            icon={<ExternalLink className="w-4 h-4 text-[#53617B]" />}
          >
            View Profile Showcase
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => handleOpenCreateModal()}
            icon={<Plus className="w-4 h-4" />}
          >
            Add Credential
          </Button>
        </div>
      </div>

      {/* 2. Real-time Summary Metrics Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
        {/* Card 1: Total Credentials */}
        <div className="bg-white rounded-card border border-[#D6DDEC] p-5 sm:p-6 shadow-sm flex flex-col justify-between h-full transition-all hover:shadow-md hover:border-[#657BFA]/30">
          <div className="flex items-start justify-between gap-3 min-h-[40px]">
            <span className="text-xs sm:text-sm font-semibold text-[#53617B] leading-snug">
              Total Credentials
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#DDE2FF] text-[#657BFA] flex items-center justify-center shrink-0 border border-[#657BFA]/20">
              <Award className="w-4 h-4 text-[#657BFA]" />
            </div>
          </div>
          <div className="my-3 sm:my-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#17213D] tracking-tight leading-none">
              {totalCreds}
            </div>
          </div>
          <div>
            <p className="text-xs text-[#53617B] leading-normal">
              Certificates & badges recorded
            </p>
          </div>
        </div>

        {/* Card 2: Verified Proofs */}
        <div className="bg-white rounded-card border border-[#D6DDEC] p-5 sm:p-6 shadow-sm flex flex-col justify-between h-full transition-all hover:shadow-md hover:border-[#86EFAC]">
          <div className="flex items-start justify-between gap-3 min-h-[40px]">
            <span className="text-xs sm:text-sm font-semibold text-[#53617B] leading-snug">
              Verified Proofs
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#DCFCE7] text-[#166534] flex items-center justify-center shrink-0 border border-[#86EFAC]/40">
              <ShieldCheck className="w-4 h-4 text-[#166534]" />
            </div>
          </div>
          <div className="my-3 sm:my-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#166534] tracking-tight leading-none">
              {verifiedCount}
            </div>
          </div>
          <div>
            <p className="text-xs text-[#53617B] leading-normal">
              Verified digital records
            </p>
          </div>
        </div>

        {/* Card 3: Showcased on Profile */}
        <div className="bg-white rounded-card border border-[#D6DDEC] p-5 sm:p-6 shadow-sm flex flex-col justify-between h-full transition-all hover:shadow-md hover:border-amber-300">
          <div className="flex items-start justify-between gap-3 min-h-[40px]">
            <span className="text-xs sm:text-sm font-semibold text-[#53617B] leading-snug">
              Showcased on Profile
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] text-amber-500 flex items-center justify-center shrink-0 border border-[#FDE68A]">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            </div>
          </div>
          <div className="my-3 sm:my-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#17213D] tracking-tight leading-none">
              {featuredCount}
            </div>
          </div>
          <div>
            <p className="text-xs text-[#53617B] leading-normal">
              Featured in public portfolio
            </p>
          </div>
        </div>

        {/* Card 4: Tracked Courses */}
        <div className="bg-white rounded-card border border-[#D6DDEC] p-5 sm:p-6 shadow-sm flex flex-col justify-between h-full transition-all hover:shadow-md hover:border-[#A18AF5]/40">
          <div className="flex items-start justify-between gap-3 min-h-[40px]">
            <span className="text-xs sm:text-sm font-semibold text-[#53617B] leading-snug">
              Tracked Courses
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#F3E8FF] text-[#A18AF5] flex items-center justify-center shrink-0 border border-[#A18AF5]/20">
              <BookOpen className="w-4 h-4 text-[#A18AF5]" />
            </div>
          </div>
          <div className="my-3 sm:my-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#17213D] tracking-tight leading-none">
              {trackedCoursesCount}
            </div>
          </div>
          <div>
            <p className="text-xs text-[#53617B] leading-normal">
              In learning plan
            </p>
          </div>
        </div>
      </div>

      {/* 3. Section Navigation Tabs */}
      <div className="border-b border-[#D6DDEC] flex items-center gap-2 overflow-x-auto text-xs font-semibold">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2.5 border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'all'
              ? 'border-[#657BFA] text-[#17213D] font-bold'
              : 'border-transparent text-[#53617B] hover:text-[#17213D]'
          }`}
        >
          All Credentials ({credentials.length})
        </button>
        <button
          onClick={() => setActiveTab('certificates')}
          className={`px-4 py-2.5 border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'certificates'
              ? 'border-[#657BFA] text-[#17213D] font-bold'
              : 'border-transparent text-[#53617B] hover:text-[#17213D]'
          }`}
        >
          Certificates & Badges
        </button>
        <button
          onClick={() => setActiveTab('coding')}
          className={`px-4 py-2.5 border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'coding'
              ? 'border-[#657BFA] text-[#17213D] font-bold'
              : 'border-transparent text-[#53617B] hover:text-[#17213D]'
          }`}
        >
          Coding Achievements
        </button>
        <button
          onClick={() => setActiveTab('courses')}
          className={`px-4 py-2.5 border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'courses'
              ? 'border-[#657BFA] text-[#17213D] font-bold'
              : 'border-transparent text-[#53617B] hover:text-[#17213D]'
          }`}
        >
          Explore Courses ({courses.length})
        </button>
        <button
          onClick={() => setActiveTab('learning_plan')}
          className={`px-4 py-2.5 border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'learning_plan'
              ? 'border-[#657BFA] text-[#17213D] font-bold'
              : 'border-transparent text-[#53617B] hover:text-[#17213D]'
          }`}
        >
          My Learning Plan ({learningPlan.length})
        </button>
      </div>

      {/* 4. Credentials Vault View (All, Certificates, Coding Tabs) */}
      {(activeTab === 'all' || activeTab === 'certificates' || activeTab === 'coding') && (
        <div className="space-y-6">
          {/* Search & Filters */}
          <div className="bg-white rounded-card border border-[#D6DDEC] p-4 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#53617B]" />
              <input
                type="text"
                placeholder="Search credentials by title, issuer, or skill..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] placeholder:text-[#53617B]/60 text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Platform filter */}
              <select
                value={selectedIssuer}
                onChange={(e) => setSelectedIssuer(e.target.value)}
                className="p-2 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none cursor-pointer"
              >
                <option value="all">All Platforms</option>
                {SUPPORTED_ISSUERS.map((iss) => (
                  <option key={iss} value={iss}>{iss}</option>
                ))}
              </select>

              {/* Category filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="p-2 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                <option value="course_certificate">Course Certificate</option>
                <option value="professional_certification">Professional Certification</option>
                <option value="digital_badge">Digital Badge</option>
                <option value="coding_achievement">Coding Achievement</option>
                <option value="contest_achievement">Contest / Competition</option>
                <option value="other">Other Credential</option>
              </select>

              {/* Status filter */}
              <select
                value={selectedVerification}
                onChange={(e) => setSelectedVerification(e.target.value)}
                className="p-2 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="verified">Verified Proof</option>
                <option value="unverified">Unverified</option>
                <option value="verification_unavailable">Verification Unavailable</option>
              </select>

              {/* Sort by */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="p-2 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none cursor-pointer"
              >
                <option value="newest">Sort: Newest First</option>
                <option value="oldest">Sort: Oldest First</option>
                <option value="title">Sort: Title A-Z</option>
              </select>
            </div>
          </div>

          {/* Credentials Grid */}
          {isLoadingCredentials ? (
            <div className="py-16 text-center text-xs text-[#53617B]">
              Loading your verified credentials...
            </div>
          ) : filteredCredentials.length === 0 ? (
            <EmptyState
              title={credentials.length === 0 ? 'No credentials added yet' : 'No credentials match your filters'}
              description={
                credentials.length === 0
                  ? 'Add your verified course certificates, digital badges, or coding achievements to build your proof-of-work portfolio.'
                  : 'Try clearing your search query or filters to view all credentials.'
              }
              actionText={credentials.length === 0 ? 'Add Your First Credential' : 'Clear Filters'}
              onAction={
                credentials.length === 0
                  ? () => handleOpenCreateModal(activeTab === 'coding' ? 'coding_achievement' : undefined)
                  : () => {
                      setSearchQuery('');
                      setSelectedIssuer('all');
                      setSelectedCategory('all');
                      setSelectedVerification('all');
                    }
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCredentials.map((cred) => {
                const isVerified = cred.verificationStatus === 'verified';
                const isCoding = cred.category === 'coding_achievement' || cred.category === 'contest_achievement';

                return (
                  <Card key={cred.id} hoverable className="flex flex-col justify-between group transition-all">
                    <CardBody className="p-5 space-y-3.5">
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 rounded-xl bg-[#E9EDF6] border border-[#D6DDEC] text-[#17213D] font-extrabold text-sm flex items-center justify-center shrink-0">
                            {cred.issuer.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <span className="text-[11px] font-bold text-[#53617B] block truncate max-w-[170px]">
                              {cred.issuer}
                            </span>
                            <span className="text-[10px] text-[#53617B]/80 block">
                              {cred.issueDate}
                            </span>
                          </div>
                        </div>

                        {/* Featured toggle & status */}
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={(e) => handleToggleFeatured(cred.id, e)}
                            className="p-1 rounded-md text-[#53617B] hover:text-amber-500 transition-colors"
                            title={cred.featured ? 'Featured on Profile (Click to remove)' : 'Feature on Profile'}
                          >
                            <Star
                              className={`w-4 h-4 ${
                                cred.featured ? 'fill-amber-400 text-amber-500' : 'text-[#53617B]/50'
                              }`}
                            />
                          </button>

                          <Badge
                            variant={isVerified ? 'success' : cred.verificationStatus === 'unverified' ? 'warning' : 'neutral'}
                            size="sm"
                          >
                            {isVerified ? 'Verified' : cred.verificationStatus === 'unverified' ? 'Unverified' : 'Unavailable'}
                          </Badge>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-[#17213D] leading-snug group-hover:text-[#657BFA] transition-colors line-clamp-2">
                          {cred.title}
                        </h3>
                        {cred.courseName && cred.courseName !== cred.title && (
                          <p className="text-xs text-[#53617B] mt-0.5 line-clamp-1">
                            {cred.courseName}
                          </p>
                        )}
                      </div>

                      {cred.description && (
                        <p className="text-xs text-[#53617B] line-clamp-2 leading-relaxed">
                          {cred.description}
                        </p>
                      )}

                      {/* Skills Demonstrated */}
                      {cred.skills && cred.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {cred.skills.slice(0, 4).map((s) => (
                            <span
                              key={s}
                              className="px-2 py-0.5 rounded text-[10px] font-medium bg-[#E9EDF6] text-[#17213D] border border-[#D6DDEC]"
                            >
                              {s}
                            </span>
                          ))}
                          {cred.skills.length > 4 && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-[#E9EDF6] text-[#53617B]">
                              +{cred.skills.length - 4}
                            </span>
                          )}
                        </div>
                      )}
                    </CardBody>

                    <CardFooter className="py-2.5 px-5 flex items-center justify-between text-xs bg-[#F8FAFC] border-t border-[#D6DDEC]">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setSelectedDetailCredential(cred)}
                          className="text-xs font-semibold text-[#17213D] hover:text-[#657BFA] transition-colors"
                        >
                          Details
                        </button>
                        <span className="text-[#D6DDEC]">•</span>
                        <a
                          href={cred.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-[#657BFA] hover:underline inline-flex items-center gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>Open Proof</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleOpenEditModal(cred)}
                          className="p-1.5 rounded text-[#53617B] hover:text-[#17213D] transition-colors"
                          title="Edit Credential"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeletingCredentialId(cred.id)}
                          className="p-1.5 rounded text-[#53617B] hover:text-red-600 transition-colors"
                          title="Delete Credential"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 5. Explore Courses Section */}
      {activeTab === 'courses' && (
        <div className="space-y-6">
          <div className="bg-white rounded-card border border-[#D6DDEC] p-4 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#53617B]" />
              <input
                type="text"
                placeholder="Search official courses by title, topic, or skill..."
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] placeholder:text-[#53617B]/60 text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedCourseProvider}
                onChange={(e) => setSelectedCourseProvider(e.target.value)}
                className="p-2 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none cursor-pointer"
              >
                <option value="all">All Providers</option>
                <option value="freeCodeCamp">freeCodeCamp</option>
                <option value="NPTEL">NPTEL / SWAYAM</option>
                <option value="edX">edX / Harvard</option>
                <option value="Coursera">Coursera</option>
                <option value="Microsoft">Microsoft Learn</option>
                <option value="Cisco">Cisco NetAcad</option>
                <option value="AWS">AWS Skill Builder</option>
              </select>

              <select
                value={selectedCourseDifficulty}
                onChange={(e) => setSelectedCourseDifficulty(e.target.value)}
                className="p-2 rounded-lg border border-[#D6DDEC] bg-white text-[#17213D] text-xs focus:ring-2 focus:ring-[#657BFA]/30 focus:outline-none cursor-pointer"
              >
                <option value="all">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>

              <button
                onClick={() => setFreeCourseOnly(!freeCourseOnly)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                  freeCourseOnly
                    ? 'bg-[#17213D] text-white border-[#17213D]'
                    : 'bg-white text-[#53617B] border-[#D6DDEC] hover:text-[#17213D]'
                }`}
              >
                Free Course Access
              </button>

              <button
                onClick={() => setFreeCertOnly(!freeCertOnly)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                  freeCertOnly
                    ? 'bg-[#166534] text-white border-[#166534]'
                    : 'bg-white text-[#53617B] border-[#D6DDEC] hover:text-[#17213D]'
                }`}
              >
                Free Certificate
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredCourses.map((crs) => {
              const userTracking = learningPlan.find((p) => p.courseId === crs.id);

              return (
                <Card key={crs.id} className="flex flex-col justify-between">
                  <CardBody className="p-5 sm:p-6 space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#53617B] mb-1">
                          <span className="font-bold text-[#17213D]">{crs.provider}</span>
                          <span className="text-[#D6DDEC]">•</span>
                          <span>{crs.difficulty}</span>
                        </div>
                        <h3 className="text-base font-bold text-[#17213D] leading-snug">
                          {crs.title}
                        </h3>
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <Badge
                          variant={crs.courseCost === 'Free' ? 'success' : 'coral'}
                          size="sm"
                        >
                          {crs.courseCost} Access
                        </Badge>
                        <span className="text-[10px] font-semibold text-[#53617B]">
                          {crs.certificateAvailability}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-[#53617B] leading-relaxed">
                      {crs.description}
                    </p>

                    {/* Certificate cost disclosure */}
                    <div className="p-2.5 rounded-lg bg-[#E9EDF6]/60 border border-[#D6DDEC] text-[11px] text-[#17213D] flex items-center justify-between">
                      <span className="text-[#53617B]">Certificate Details:</span>
                      <span className="font-bold">{crs.certificateCost}</span>
                    </div>

                    {/* Skills Covered */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {crs.skills.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded text-[10px] font-medium bg-[#E9EDF6] text-[#17213D] border border-[#D6DDEC]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    <div className="text-[10px] text-[#53617B] pt-1">
                      Source verified: <strong>{crs.lastChecked}</strong>
                    </div>
                  </CardBody>

                  <CardFooter className="py-3 px-5 sm:px-6 flex items-center justify-between text-xs bg-[#F8FAFC] border-t border-[#D6DDEC]">
                    <a
                      href={crs.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#657BFA] hover:underline inline-flex items-center gap-1.5"
                    >
                      <span>Open Official Course</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <Button
                      variant={userTracking ? 'outline' : 'primary'}
                      size="sm"
                      onClick={() => handleOpenTrackCourseModal(crs)}
                    >
                      {userTracking ? `Tracking (${userTracking.status})` : 'Track in My Plan'}
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* 6. My Learning Plan View */}
      {activeTab === 'learning_plan' && (
        <div className="space-y-6">
          <div className="bg-white rounded-card border border-[#D6DDEC] p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#17213D]">
                My Personal Learning & Certification Plan
              </h2>
              <p className="text-xs text-[#53617B] mt-0.5">
                Track courses you are currently studying and set target completion milestones.
              </p>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveTab('courses')}
              icon={<Plus className="w-4 h-4" />}
            >
              Browse More Courses
            </Button>
          </div>

          {learningPlan.length === 0 ? (
            <EmptyState
              title="No courses tracked yet"
              description="Explore the curated official course catalog and add courses to your personal learning plan."
              actionText="Explore Courses"
              onAction={() => setActiveTab('courses')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {learningPlan.map((planItem) => {
                const course = planItem.course || courses.find((c) => c.id === planItem.courseId);

                return (
                  <Card key={planItem.id} className="flex flex-col justify-between">
                    <CardBody className="p-5 space-y-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-bold text-[#53617B]">
                            {course?.provider || 'Official Course'}
                          </span>
                          <h3 className="text-sm font-bold text-[#17213D] leading-snug">
                            {course?.title || `Course ID: ${planItem.courseId}`}
                          </h3>
                        </div>

                        <Badge
                          variant={
                            planItem.status === 'completed'
                              ? 'success'
                              : planItem.status === 'in_progress'
                              ? 'violet'
                              : 'neutral'
                          }
                          size="sm"
                        >
                          {planItem.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </div>

                      {/* Progress bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-[#53617B]">
                          <span>Progress: {planItem.progressPercent}%</span>
                          {planItem.targetCompletionDate && (
                            <span>Target: {planItem.targetCompletionDate}</span>
                          )}
                        </div>
                        <div className="w-full h-2 rounded-full bg-[#E9EDF6] overflow-hidden">
                          <div
                            className="h-full bg-[#657BFA] transition-all duration-300"
                            style={{ width: `${planItem.progressPercent}%` }}
                          />
                        </div>
                      </div>

                      {planItem.notes && (
                        <p className="text-xs text-[#53617B] bg-[#F8FAFC] p-2.5 rounded-lg border border-[#D6DDEC] italic">
                          "{planItem.notes}"
                        </p>
                      )}
                    </CardBody>

                    <CardFooter className="py-2.5 px-5 flex items-center justify-between text-xs bg-[#F8FAFC] border-t border-[#D6DDEC]">
                      {course?.officialUrl ? (
                        <a
                          href={course.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-[#657BFA] hover:underline inline-flex items-center gap-1"
                        >
                          <span>Open Course</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span />
                      )}

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          if (course) handleOpenTrackCourseModal(course);
                        }}
                      >
                        Update Progress
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 7. Modal: Add / Edit Credential */}
      {isFormModalOpen && (
        <Modal
          isOpen={isFormModalOpen}
          onClose={() => setIsFormModalOpen(false)}
          title={editingCredential ? 'Edit Credential' : 'Add Credential to Vault'}
          subtitle="Record authentic course certificates, digital badges, or coding achievements."
          maxWidth="2xl"
          closeOnBackdropClick={false}
          footer={
            <>
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => setIsFormModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                type="submit"
                form="credentialForm"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : editingCredential ? 'Update Credential' : 'Save to Vault'}
              </Button>
            </>
          }
        >
          <form id="credentialForm" onSubmit={handleSaveCredential} className="space-y-4">
            {formErrorMessage && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-semibold flex items-center gap-2.5 shadow-sm">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{formErrorMessage}</span>
              </div>
            )}

            <div>
              <label htmlFor="formTitle" className="block text-xs font-bold text-[#17213D] mb-1.5">
                Credential or Achievement Title <span className="text-red-500">*</span>
              </label>
              <input
                id="formTitle"
                type="text"
                placeholder="e.g. Responsive Web Design Certification, AWS Cloud Practitioner"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                required
                className="w-full h-10 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] placeholder:text-[#64748B] text-sm focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="formIssuer" className="block text-xs font-bold text-[#17213D] mb-1.5">
                  Issuing Platform / Organization <span className="text-red-500">*</span>
                </label>
                <select
                  id="formIssuer"
                  value={formIssuer}
                  onChange={(e) => setFormIssuer(e.target.value)}
                  className="w-full h-10 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] text-sm focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none cursor-pointer"
                >
                  {SUPPORTED_ISSUERS.map((iss) => (
                    <option key={iss} value={iss} className="text-[#17213D] bg-white">{iss}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="formCategory" className="block text-xs font-bold text-[#17213D] mb-1.5">
                  Credential Category
                </label>
                <select
                  id="formCategory"
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as CredentialCategory)}
                  className="w-full h-10 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] text-sm focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none cursor-pointer"
                >
                  <option value="course_certificate" className="text-[#17213D] bg-white">Course Completion Certificate</option>
                  <option value="professional_certification" className="text-[#17213D] bg-white">Professional Certification</option>
                  <option value="digital_badge" className="text-[#17213D] bg-white">Digital Badge / Trophy</option>
                  <option value="coding_achievement" className="text-[#17213D] bg-white">Coding Achievement</option>
                  <option value="contest_achievement" className="text-[#17213D] bg-white">Contest / Competition</option>
                  <option value="other" className="text-[#17213D] bg-white">Other Credential</option>
                </select>
              </div>
            </div>

            {formIssuer === 'Other' && (
              <div>
                <label htmlFor="formCustomIssuer" className="block text-xs font-bold text-[#17213D] mb-1.5">
                  Specify Platform Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="formCustomIssuer"
                  type="text"
                  placeholder="e.g. Stanford Online, GitHub Foundations"
                  value={formCustomIssuer}
                  onChange={(e) => setFormCustomIssuer(e.target.value)}
                  required
                  className="w-full h-10 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] placeholder:text-[#64748B] text-sm focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="formIssueDate" className="block text-xs font-bold text-[#17213D] mb-1.5">
                  Issue Date <span className="text-red-500">*</span>
                </label>
                <input
                  id="formIssueDate"
                  type="date"
                  value={formIssueDate}
                  onChange={(e) => setFormIssueDate(e.target.value)}
                  required
                  className="w-full h-10 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] text-sm [color-scheme:light] focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="formExpiryDate" className="block text-xs font-bold text-[#17213D] mb-1.5">
                  Expiry Date <span className="text-[#53617B] font-normal">(Optional)</span>
                </label>
                <input
                  id="formExpiryDate"
                  type="date"
                  value={formExpiryDate}
                  onChange={(e) => setFormExpiryDate(e.target.value)}
                  className="w-full h-10 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] text-sm [color-scheme:light] focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="formCredentialUrl" className="block text-xs font-bold text-[#17213D] mb-1.5">
                Official Credential / Verification URL <span className="text-red-500">*</span>
              </label>
              <input
                id="formCredentialUrl"
                type="url"
                placeholder="https://www.freecodecamp.org/certification/... or https://..."
                value={formCredentialUrl}
                onChange={(e) => setFormCredentialUrl(e.target.value)}
                required
                className="w-full h-10 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] placeholder:text-[#64748B] text-sm focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none"
              />
              <p className="text-[11px] text-[#53617B] mt-1.5 leading-normal">
                Direct link to the issuing platform's public verification page or profile for authenticity verification.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="formCredentialId" className="block text-xs font-bold text-[#17213D] mb-1.5">
                  Credential ID / Serial <span className="text-[#53617B] font-normal">(Optional)</span>
                </label>
                <input
                  id="formCredentialId"
                  type="text"
                  placeholder="e.g. CERT-982B-1049"
                  value={formCredentialId}
                  onChange={(e) => setFormCredentialId(e.target.value)}
                  className="w-full h-10 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] placeholder:text-[#64748B] text-sm focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="formCourseName" className="block text-xs font-bold text-[#17213D] mb-1.5">
                  Course or Specialization <span className="text-[#53617B] font-normal">(Optional)</span>
                </label>
                <input
                  id="formCourseName"
                  type="text"
                  placeholder="e.g. Python for Everybody Specialization"
                  value={formCourseName}
                  onChange={(e) => setFormCourseName(e.target.value)}
                  className="w-full h-10 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] placeholder:text-[#64748B] text-sm focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="formSkillsInput" className="block text-xs font-bold text-[#17213D] mb-1.5">
                Demonstrated Skills <span className="text-[#53617B] font-normal">(comma-separated)</span>
              </label>
              <input
                id="formSkillsInput"
                type="text"
                placeholder="e.g. Python, REST APIs, SQL, Algorithms"
                value={formSkillsInput}
                onChange={(e) => setFormSkillsInput(e.target.value)}
                className="w-full h-10 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] placeholder:text-[#64748B] text-sm focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="formDescription" className="block text-xs font-bold text-[#17213D] mb-1.5">
                Description & Notes <span className="text-[#53617B] font-normal">(Optional)</span>
              </label>
              <textarea
                id="formDescription"
                rows={3}
                placeholder="Brief summary of what you built or learned to earn this credential..."
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] placeholder:text-[#64748B] text-sm focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none resize-none leading-relaxed"
              />
            </div>

            {/* Checkbox: Showcase on profile */}
            <div className="flex items-start gap-3 p-3.5 bg-[#F4F6FB] rounded-xl border border-[#CBD5E1] hover:border-[#657BFA]/40 transition-colors">
              <input
                type="checkbox"
                id="formFeatured"
                checked={formFeatured}
                onChange={(e) => setFormFeatured(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-[#657BFA] focus:ring-[#657BFA] border-[#CBD5E1] cursor-pointer shrink-0"
              />
              <div>
                <label htmlFor="formFeatured" className="text-xs font-bold text-[#17213D] cursor-pointer block">
                  Showcase in Featured Portfolio
                </label>
                <p className="text-[11px] text-[#53617B] mt-0.5 leading-normal">
                  Highlights this verified credential in your profile showcase and shareable portfolio view.
                </p>
              </div>
            </div>
          </form>
        </Modal>
      )}

      {/* 8. Modal: Credential Details */}
      {selectedDetailCredential && (
        <Modal
          isOpen={!!selectedDetailCredential}
          onClose={() => setSelectedDetailCredential(null)}
          title={selectedDetailCredential.title}
          subtitle={`${selectedDetailCredential.issuer} • Issued on ${selectedDetailCredential.issueDate}`}
          maxWidth="xl"
          footer={
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedDetailCredential(null)}
              >
                Close
              </Button>
              <a
                href={selectedDetailCredential.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="primary"
                  size="sm"
                  icon={<ExternalLink className="w-4 h-4" />}
                  iconPosition="right"
                >
                  Verify on Official Page
                </Button>
              </a>
            </>
          }
        >
          <div className="space-y-4 text-xs text-[#17213D]">
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] space-y-3">
              <div className="flex justify-between items-center py-0.5">
                <span className="text-[#53617B] font-medium">Issuing Organization:</span>
                <span className="font-bold text-[#17213D] text-sm">{selectedDetailCredential.issuer}</span>
              </div>
              <div className="flex justify-between items-center py-0.5 border-t border-[#E2E8F0] pt-2">
                <span className="text-[#53617B] font-medium">Category:</span>
                <span className="font-semibold text-[#17213D]">
                  {selectedDetailCredential.category.replace('_', ' ').toUpperCase()}
                </span>
              </div>
              {selectedDetailCredential.credentialId && (
                <div className="flex justify-between items-center py-0.5 border-t border-[#E2E8F0] pt-2">
                  <span className="text-[#53617B] font-medium">Credential ID:</span>
                  <span className="font-mono font-bold text-[#17213D]">
                    {selectedDetailCredential.credentialId}
                  </span>
                </div>
              )}
              <div className="flex justify-between items-center py-0.5 border-t border-[#E2E8F0] pt-2">
                <span className="text-[#53617B] font-medium">Verification Status:</span>
                <Badge
                  variant={
                    selectedDetailCredential.verificationStatus === 'verified'
                      ? 'success'
                      : 'warning'
                  }
                  size="sm"
                >
                  {selectedDetailCredential.verificationStatus.replace('_', ' ').toUpperCase()}
                </Badge>
              </div>
            </div>

            {selectedDetailCredential.description && (
              <div>
                <h4 className="font-bold text-[#17213D] mb-1.5 text-xs">Summary & Context</h4>
                <p className="text-xs text-[#53617B] leading-relaxed bg-[#F8FAFC] p-3 rounded-xl border border-[#E2E8F0]">
                  {selectedDetailCredential.description}
                </p>
              </div>
            )}

            {/* Skills */}
            {selectedDetailCredential.skills?.length > 0 && (
              <div>
                <h4 className="font-bold text-[#17213D] mb-1.5 text-xs">Demonstrated Skills</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedDetailCredential.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#E9EDF6] text-[#17213D] border border-[#CBD5E1]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Verification disclosure notice */}
            <div className="p-3.5 bg-[#FEF3C7] border border-[#FDE68A] rounded-xl text-xs text-[#92400E] space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <Info className="w-4 h-4 text-[#92400E]" />
                <span>Verification Transparency</span>
              </div>
              <p className="leading-relaxed">
                Authentic platform credentials are confirmed by inspecting the original issuing platform's official verification page or profile record.
              </p>
            </div>
          </div>
        </Modal>
      )}

      {/* 9. Modal: Course Learning Progress */}
      {trackingCourse && (
        <Modal
          isOpen={!!trackingCourse}
          onClose={() => setTrackingCourse(null)}
          title={`Track: ${trackingCourse.title}`}
          subtitle={`${trackingCourse.provider} • ${trackingCourse.difficulty}`}
          maxWidth="lg"
          footer={
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTrackingCourse(null)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleSaveCourseTracking}
              >
                Save Learning Status
              </Button>
            </>
          }
        >
          <div className="space-y-4">
            <div>
              <label htmlFor="trackStatus" className="block text-xs font-bold text-[#17213D] mb-1.5">Learning Status</label>
              <select
                id="trackStatus"
                value={trackStatus}
                onChange={(e) => setTrackStatus(e.target.value as LearningPlanStatus)}
                className="w-full h-10 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] text-sm focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none cursor-pointer"
              >
                <option value="planned" className="text-[#17213D] bg-white">Planned (Queued to learn)</option>
                <option value="in_progress" className="text-[#17213D] bg-white">In Progress (Currently actively studying)</option>
                <option value="completed" className="text-[#17213D] bg-white">Completed (Finished coursework)</option>
              </select>
            </div>

            <div>
              <label htmlFor="trackProgressPercent" className="block text-xs font-bold text-[#17213D] mb-1.5">
                Progress: {trackProgressPercent}%
              </label>
              <input
                id="trackProgressPercent"
                type="range"
                min="0"
                max="100"
                step="5"
                value={trackProgressPercent}
                onChange={(e) => setTrackProgressPercent(parseInt(e.target.value, 10))}
                className="w-full cursor-pointer accent-[#657BFA] h-2 bg-[#E9EDF6] rounded-lg"
              />
            </div>

            <div>
              <label htmlFor="trackTargetDate" className="block text-xs font-bold text-[#17213D] mb-1.5">
                Target Completion Date <span className="text-[#53617B] font-normal">(Optional)</span>
              </label>
              <input
                id="trackTargetDate"
                type="date"
                value={trackTargetDate}
                onChange={(e) => setTrackTargetDate(e.target.value)}
                className="w-full h-10 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] text-sm [color-scheme:light] focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="trackNotes" className="block text-xs font-bold text-[#17213D] mb-1.5">
                Personal Study Notes <span className="text-[#53617B] font-normal">(Optional)</span>
              </label>
              <textarea
                id="trackNotes"
                rows={3}
                placeholder="e.g. Completed week 3 algorithms. Studying dynamic programming next."
                value={trackNotes}
                onChange={(e) => setTrackNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[#17213D] placeholder:text-[#64748B] text-sm focus:border-[#657BFA] focus:ring-2 focus:ring-[#657BFA]/20 focus:outline-none resize-none leading-relaxed"
              />
            </div>
          </div>
        </Modal>
      )}

      {/* 10. Modal: Delete Confirmation */}
      {deletingCredentialId && (
        <Modal
          isOpen={!!deletingCredentialId}
          onClose={() => setDeletingCredentialId(null)}
          title="Delete Credential?"
          subtitle="Are you sure you want to remove this credential from your vault?"
          maxWidth="sm"
          footer={
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDeletingCredentialId(null)}
              >
                Keep Credential
              </Button>
              <Button
                variant="coral"
                size="sm"
                onClick={handleConfirmDelete}
              >
                Confirm Delete
              </Button>
            </>
          }
        >
          <div className="space-y-3 text-xs text-[#17213D]">
            <p className="text-[#53617B] text-sm leading-relaxed">
              This action will remove the credential record from your vault and un-feature it from your public portfolio.
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CertificateVaultPage;
