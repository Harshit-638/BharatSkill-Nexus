import React, { createContext, useContext, useState } from 'react';
import { UserProfile } from '../types/api';

interface CreditRewardToast {
  amount: number;
  reason: string;
}

interface UserContextType {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  skillCredits: number;
  setSkillCredits: (credits: number | ((prev: number) => number)) => void;
  awardCredits: (amount: number, reason: string) => void;
  creditRewardToast: CreditRewardToast | null;
  logout: () => void;
  updateUser: (partial: Partial<UserProfile>) => void;
}

const DEFAULT_DEMO_USER: UserProfile = {
  id: 'bsn_demo_student_01',
  name: 'Harshit Sharma',
  email: 'harshit.sharma@example.com',
  location: 'Ghaziabad, Uttar Pradesh',
  education: 'B.Tech Computer Science (3rd Year)',
  skills: ['C++', 'DSA', 'React', 'JavaScript', 'Git', 'Tailwind CSS'],
  interests: ['Web Development', 'Artificial Intelligence', 'Open Source'],
  careerGoal: 'Full-Stack Software Engineer',
  experienceLevel: 'Intermediate',
  learningPreference: 'Build Projects',
  profileStrength: 88,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const UserContext = createContext<UserContextType>({
  user: DEFAULT_DEMO_USER,
  setUser: () => {},
  skillCredits: 145,
  setSkillCredits: () => {},
  awardCredits: () => {},
  creditRewardToast: null,
  logout: () => {},
  updateUser: () => {},
});

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUserState] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('bsn_user_profile');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse cached profile:', e);
    }
    localStorage.setItem('bsn_user_profile', JSON.stringify(DEFAULT_DEMO_USER));
    return DEFAULT_DEMO_USER;
  });

  const [skillCredits, setSkillCreditsState] = useState<number>(() => {
    try {
      const savedCredits = localStorage.getItem('bsn_skill_credits');
      if (savedCredits) return parseInt(savedCredits, 10);
    } catch {}
    return 145;
  });

  const [creditRewardToast, setCreditRewardToast] = useState<CreditRewardToast | null>(null);

  const setUser = (newUser: UserProfile | null) => {
    setUserState(newUser);
    if (newUser) {
      localStorage.setItem('bsn_user_profile', JSON.stringify(newUser));
    } else {
      localStorage.removeItem('bsn_user_profile');
    }
  };

  const setSkillCredits = (value: number | ((prev: number) => number)) => {
    setSkillCreditsState(prev => {
      const next = typeof value === 'function' ? value(prev) : value;
      localStorage.setItem('bsn_skill_credits', next.toString());
      return next;
    });
  };

  const awardCredits = (amount: number, reason: string) => {
    setSkillCredits(prev => prev + amount);
    setCreditRewardToast({ amount, reason });
    setTimeout(() => {
      setCreditRewardToast(null);
    }, 2000);
  };

  const updateUser = (partial: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...partial, updatedAt: new Date().toISOString() };
    setUser(updated);
  };

  const logout = () => {
    localStorage.removeItem('bsn_user_profile');
    setUserState(null);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        skillCredits,
        setSkillCredits,
        awardCredits,
        creditRewardToast,
        logout,
        updateUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
export default UserContext;
