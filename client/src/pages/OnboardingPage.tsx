import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  MapPin,
  GraduationCap,
  Code2,
  Plus,
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Briefcase,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { OnboardingFormData, UserProfile } from '../types/api';
import { saveProfile } from '../services/api';
import { useUser } from '../context/UserContext';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const DRAFT_KEY = 'bsn_onboarding_draft';

const INITIAL_FORM_DATA: OnboardingFormData = {
  name: '',
  email: '',
  location: '',
  education: 'Undergraduate',
  skills: ['Python', 'React'],
  interests: ['Artificial Intelligence', 'Web Development'],
  careerGoal: 'Get an Internship',
  experienceLevel: 'Intermediate',
  learningPreference: 'Build Projects',
};

const SUGGESTED_SKILLS = {
  Programming: ['Python', 'JavaScript', 'React', 'C++', 'Java', 'Node.js', 'TypeScript', 'SQL'],
  Design: ['UI/UX', 'Figma', 'Graphic Design', 'Tailwind CSS', 'User Research'],
  Tools: ['Git', 'GitHub', 'Linux', 'Docker', 'REST APIs', 'Data Structures']
};

const CAREER_INTERESTS = [
  'Web Development',
  'Artificial Intelligence',
  'Blockchain',
  'Data Science',
  'Cybersecurity',
  'Product Design',
  'Open Source'
];

const CAREER_GOALS = [
  'Full-Stack Software Engineer',
  'Frontend Developer',
  'Backend & Systems Engineer',
  'AI / Machine Learning Engineer',
  'Get an Internship',
  'Contribute to Open Source'
];

const EDUCATION_LEVELS = [
  'Undergraduate (B.Tech / BCA / B.Sc)',
  'Postgraduate (M.Tech / MCA / M.Sc)',
  'Self-Taught / Bootcamper',
  'High School',
  'Other'
];

const EXPERIENCE_LEVELS = [
  { level: 'Beginner', desc: 'Starting out, learning fundamentals and exploring core tools' },
  { level: 'Intermediate', desc: 'Built several projects and comfortable with independent problem solving' },
  { level: 'Advanced', desc: 'Production experience, system optimization, and architectural decisions' }
];

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { setUser } = useUser();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<OnboardingFormData>(INITIAL_FORM_DATA);
  const [customSkillInput, setCustomSkillInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (saved) {
      try {
        setFormData(JSON.parse(saved));
      } catch (e) {
        console.error('Error restoring draft:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
  }, [formData]);

  const handleNext = () => {
    setErrorMessage('');
    if (currentStep === 1) {
      if (!formData.name.trim()) return setErrorMessage('Please enter your full name');
      if (!formData.email.trim() || !formData.email.includes('@')) return setErrorMessage('Please enter a valid email address');
      if (!formData.location.trim()) return setErrorMessage('Please enter your city/location');
    }
    if (currentStep === 2 && formData.skills.length === 0) {
      return setErrorMessage('Please add at least one core skill');
    }
    if (currentStep === 3 && formData.interests.length === 0) {
      return setErrorMessage('Please select at least one interest');
    }

    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleFinalSubmit();
    }
  };

  const handleBack = () => {
    setErrorMessage('');
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  const addSkill = (skill: string) => {
    if (!formData.skills.includes(skill)) {
      setFormData({ ...formData, skills: [...formData.skills, skill] });
    }
  };

  const removeSkill = (skill: string) => {
    setFormData({ ...formData, skills: formData.skills.filter((s) => s !== skill) });
  };

  const toggleInterest = (interest: string) => {
    if (formData.interests.includes(interest)) {
      setFormData({ ...formData, interests: formData.interests.filter((i) => i !== interest) });
    } else {
      setFormData({ ...formData, interests: [...formData.interests, interest] });
    }
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await saveProfile(formData);
      const savedData = response.data || {
        id: `bsn_${Date.now()}`,
        ...formData,
        profileStrength: 85,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setUser(savedData);
      localStorage.removeItem(DRAFT_KEY);
      navigate('/dashboard');
    } catch (err: any) {
      // Fallback
      const fallback: UserProfile = {
        id: `bsn_${Date.now()}`,
        ...formData,
        profileStrength: 85,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setUser(fallback);
      localStorage.removeItem(DRAFT_KEY);
      navigate('/dashboard');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 flex flex-col justify-center items-center bg-[#E9EDF6] animate-fade-in-up">
      <div className="max-w-xl w-full">
        {/* Header */}
        <div className="text-center mb-6 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDE2FF] border border-[#657BFA]/30 text-[#657BFA] text-xs font-semibold mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#657BFA]" />
            <span>BharatSkill Nexus • Skill Onboarding</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17213D] tracking-tight">
            Create Your Skill Identity
          </h1>
          <p className="text-xs sm:text-sm text-[#53617B]">
            Tell us about your strengths and goals to unlock tailored opportunities and roadmap intelligence.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="bg-white border border-[#D6DDEC] rounded-card p-4 mb-6 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-[#17213D] mb-2">
            <span>Step {currentStep} of 4</span>
            <span className="text-[#657BFA] font-bold">
              {currentStep === 1
                ? 'Basic Profile'
                : currentStep === 2
                ? 'Skills & Strengths'
                : currentStep === 3
                ? 'Interests & Goals'
                : 'Experience Level'}
            </span>
          </div>
          <div className="w-full bg-[#E9EDF6] h-2 rounded-full overflow-hidden border border-[#D6DDEC]">
            <div
              className="bg-[#657BFA] h-full rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white border border-[#D6DDEC] rounded-card p-6 sm:p-8 shadow-sm">
          {errorMessage && (
            <div className="mb-5 p-3.5 rounded-lg bg-rose-50 border border-rose-300 text-rose-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* STEP 1: Basic Profile */}
          {currentStep === 1 && (
            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#17213D] mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Harshit Sharma"
                  className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-[#E9EDF6]/40 text-[#17213D] placeholder:text-[#53617B]/60 text-xs focus:bg-white focus:bg-white focus:ring-2 focus:ring-[#657BFA]/30 focus:border-[#657BFA] focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#17213D] mb-1">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. harshit@example.com"
                  className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-[#E9EDF6]/40 text-[#17213D] placeholder:text-[#53617B]/60 text-xs focus:bg-white focus:bg-white focus:ring-2 focus:ring-[#657BFA]/30 focus:border-[#657BFA] focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#17213D] mb-1">City / Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g. Ghaziabad, Uttar Pradesh"
                  className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-[#E9EDF6]/40 text-[#17213D] placeholder:text-[#53617B]/60 text-xs focus:bg-white focus:bg-white focus:ring-2 focus:ring-[#657BFA]/30 focus:border-[#657BFA] focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#17213D] mb-1">Education Level</label>
                <select
                  value={formData.education}
                  onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-[#E9EDF6]/40 text-[#17213D] text-xs focus:bg-white focus:bg-white focus:ring-2 focus:ring-[#657BFA]/30 focus:border-[#657BFA] focus:outline-none transition-all cursor-pointer"
                >
                  {EDUCATION_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl} className="bg-white bg-white">
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* STEP 2: Skills */}
          {currentStep === 2 && (
            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#17213D] mb-1.5">
                  Selected Skills ({formData.skills.length})
                </label>
                <div className="flex flex-wrap gap-1.5 min-h-12 p-3 rounded-card border border-[#D6DDEC] bg-[#E9EDF6]/40">
                  {formData.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-white bg-white text-[#17213D] border border-[#D6DDEC] shadow-xs"
                    >
                      <span>{skill}</span>
                      <button
                        onClick={() => removeSkill(skill)}
                        className="text-[#53617B] hover:text-rose-600 ml-1 transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Add custom skill */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customSkillInput}
                  onChange={(e) => setCustomSkillInput(e.target.value)}
                  placeholder="Add custom skill..."
                  className="flex-1 p-2.5 rounded-lg border border-[#D6DDEC] bg-[#E9EDF6]/40 text-[#17213D] placeholder:text-[#53617B]/60 text-xs focus:bg-white focus:bg-white focus:ring-2 focus:ring-[#657BFA]/30 focus:border-[#657BFA] focus:outline-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      if (customSkillInput.trim()) {
                        addSkill(customSkillInput.trim());
                        setCustomSkillInput('');
                      }
                    }
                  }}
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (customSkillInput.trim()) {
                      addSkill(customSkillInput.trim());
                      setCustomSkillInput('');
                    }
                  }}
                >
                  Add
                </Button>
              </div>

              {/* Suggested Skills */}
              <div>
                <span className="text-[11px] font-bold text-[#53617B] uppercase tracking-wider block mb-2">
                  Suggested Skills (Click to add)
                </span>
                <div className="space-y-2.5">
                  {Object.entries(SUGGESTED_SKILLS).map(([cat, list]) => (
                    <div key={cat}>
                      <span className="text-[11px] text-[#53617B] font-semibold block mb-1">{cat}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {list.map((s) => (
                          <button
                            key={s}
                            onClick={() => addSkill(s)}
                            disabled={formData.skills.includes(s)}
                            className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors ${
                              formData.skills.includes(s)
                                ? 'bg-[#E9EDF6] text-[#53617B] border-[#D6DDEC] opacity-50 cursor-default'
                                : 'bg-white bg-white text-[#17213D] border-[#D6DDEC] hover:border-accent-blue hover:text-[#657BFA]'
                            }`}
                          >
                            + {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Interests & Goals */}
          {currentStep === 3 && (
            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#17213D] mb-1.5">
                  Career Goal / Target Role
                </label>
                <select
                  value={formData.careerGoal}
                  onChange={(e) => setFormData({ ...formData, careerGoal: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-[#E9EDF6]/40 text-[#17213D] text-xs focus:bg-white focus:bg-white focus:ring-2 focus:ring-[#657BFA]/30 focus:border-[#657BFA] focus:outline-none cursor-pointer"
                >
                  {CAREER_GOALS.map((goal) => (
                    <option key={goal} value={goal} className="bg-white bg-white">
                      {goal}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#17213D] mb-1.5">
                  Technical Interests (Select 1 or more)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {CAREER_INTERESTS.map((interest) => {
                    const isSelected = formData.interests.includes(interest);
                    return (
                      <button
                        key={interest}
                        onClick={() => toggleInterest(interest)}
                        className={`p-3 rounded-card border text-left text-xs font-medium transition-all ${
                          isSelected
                            ? 'bg-[#DDE2FF] border-[#657BFA] text-[#657BFA] font-bold shadow-xs'
                            : 'bg-[#E9EDF6]/40 border-[#D6DDEC] text-[#17213D] hover:border-[#657BFA]/40'
                        }`}
                      >
                        {isSelected ? '✓ ' : ''}{interest}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Experience Level & Preferences */}
          {currentStep === 4 && (
            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#17213D] mb-2">
                  Experience Level
                </label>
                <div className="space-y-2">
                  {EXPERIENCE_LEVELS.map((lvl) => {
                    const isSelected = formData.experienceLevel === lvl.level;
                    return (
                      <div
                        key={lvl.level}
                        onClick={() => setFormData({ ...formData, experienceLevel: lvl.level })}
                        className={`p-3.5 rounded-card border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#DDE2FF] border-[#657BFA] text-[#17213D] shadow-xs'
                            : 'bg-[#E9EDF6]/40 border-[#D6DDEC] text-[#17213D] hover:border-[#657BFA]/40'
                        }`}
                      >
                        <div className="font-bold">{lvl.level}</div>
                        <div className="text-[11px] text-[#53617B] mt-0.5">{lvl.desc}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#17213D] mb-1">
                  Preferred Learning Mode
                </label>
                <select
                  value={formData.learningPreference}
                  onChange={(e) => setFormData({ ...formData, learningPreference: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-[#D6DDEC] bg-[#E9EDF6]/40 text-[#17213D] text-xs focus:bg-white focus:bg-white focus:ring-2 focus:ring-[#657BFA]/30 focus:border-[#657BFA] focus:outline-none cursor-pointer"
                >
                  <option value="Build Projects" className="bg-white bg-white">Build Hands-On Projects</option>
                  <option value="Guided Learning" className="bg-white bg-white">Guided Lessons & Paths</option>
                  <option value="Peer Mentorship" className="bg-white bg-white">Peer Mentorship & Reviews</option>
                  <option value="Competitions" className="bg-white bg-white">Hackathons & Challenges</option>
                </select>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="pt-6 mt-6 border-t border-[#D6DDEC] flex items-center justify-between">
            {currentStep > 1 ? (
              <Button
                variant="outline"
                size="sm"
                onClick={handleBack}
                icon={<ArrowLeft className="w-3.5 h-3.5" />}
              >
                Back
              </Button>
            ) : (
              <div />
            )}

            <Button
              variant="primary"
              size="sm"
              isLoading={isSubmitting}
              onClick={handleNext}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
              iconPosition="right"
            >
              {currentStep === 4 ? 'Complete Onboarding' : 'Continue'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
