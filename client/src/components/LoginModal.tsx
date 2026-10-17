import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, X, ArrowRight, UserCheck, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { fetchProfileByEmail } from '../services/api';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetchProfileByEmail(email.trim());
      if (response.data) {
        localStorage.setItem('bsn_user_profile', JSON.stringify(response.data));
        window.dispatchEvent(new Event('storage'));
        onClose();
        navigate('/profile');
      } else {
        throw new Error('Profile not found for this email address.');
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'No profile found with this email. Please complete onboarding first.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    const demoProfile = {
      id: 'bsn_demo_user',
      name: 'Aarav Sharma',
      email: 'aarav.sharma@example.com',
      location: 'Bengaluru, India',
      education: 'Undergraduate',
      skills: ['Python', 'React', 'Node.js', 'UI/UX', 'TypeScript'],
      interests: ['Artificial Intelligence', 'Web Development', 'Blockchain'],
      careerGoal: 'Get an Internship',
      experienceLevel: 'Intermediate',
      learningPreference: 'Build Projects',
      profileStrength: 92,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem('bsn_user_profile', JSON.stringify(demoProfile));
    window.dispatchEvent(new Event('storage'));
    onClose();
    navigate('/profile');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17213D]/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white border border-[#D6DDEC] rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative text-[#17213D]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-[#53617B] hover:text-[#17213D] hover:bg-[#E9EDF6] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6 space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#DDE2FF] border border-[#657BFA]/30 text-[#657BFA] mx-auto flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-extrabold text-[#17213D]">
            Access Your Skill Identity
          </h3>
          <p className="text-xs text-[#53617B]">
            Sign in with your registered email or use a 1-click demo profile.
          </p>
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Email Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#17213D] mb-1.5">
              Registered Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#53617B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                placeholder="aarav@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#E9EDF6]/40 border border-[#D6DDEC] focus:bg-white focus:border-[#657BFA] rounded-xl py-2.5 pl-10 pr-4 text-xs text-[#17213D] placeholder:text-[#53617B]/60 focus:outline-none focus:ring-2 focus:ring-[#657BFA]/30"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 rounded-xl bg-[#657BFA] hover:bg-[#5268E8] text-white font-semibold text-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 shadow-sm"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <span>Load Profile</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-5">
          <div className="flex-1 border-t border-[#D6DDEC]" />
          <span className="px-3 text-[11px] text-[#53617B] uppercase tracking-wider font-semibold">or demo mode</span>
          <div className="flex-1 border-t border-[#D6DDEC]" />
        </div>

        {/* 1-Click Demo Button */}
        <button
          type="button"
          onClick={handleDemoLogin}
          className="w-full py-2.5 rounded-xl bg-[#17213D] hover:bg-[#202C4E] border border-[#29385C] text-[#DDE2FF] font-medium text-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-sm"
        >
          <UserCheck className="w-4 h-4 text-[#657BFA]" />
          <span>Launch Demo Student Profile (Aarav)</span>
        </button>

        {/* Footer Note */}
        <div className="mt-5 text-center">
          <p className="text-[11px] text-[#53617B]">
            Don't have a profile yet?{' '}
            <button
              onClick={() => {
                onClose();
                navigate('/onboarding');
              }}
              className="text-[#657BFA] hover:underline font-semibold cursor-pointer"
            >
              Get Started
            </button>
          </p>
        </div>

      </div>
    </div>
  );
};

export default LoginModal;
