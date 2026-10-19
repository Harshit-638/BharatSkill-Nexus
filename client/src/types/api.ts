export interface HealthResponse {
  status: 'success' | 'error';
  message: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  location: string;
  education: string;
  skills: string[];
  interests: string[];
  careerGoal: string;
  experienceLevel: 'Beginner' | 'Intermediate' | 'Advanced' | string;
  learningPreference: string;
  profileStrength: number;
  createdAt: string;
  updatedAt: string;
}

export interface OnboardingFormData {
  name: string;
  email: string;
  location: string;
  education: string;
  skills: string[];
  interests: string[];
  careerGoal: string;
  experienceLevel: string;
  learningPreference: string;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  actions: string[];
}

export interface OpportunityPrerequisites {
  requiredCount?: number;
  skills?: string[];
  phaseRequired?: string;
}

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  category: 'Hackathon' | 'Internship' | 'Open Source' | 'Bounty' | 'Fellowship' | string;
  description: string;
  fullDescription: string;
  requiredSkills: string[];
  preferredSkills: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | string;
  experienceLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels' | string;
  location: string;
  deadline: string;
  stipendOrReward: string;
  spotsAvailable: number;
  featured: boolean;
  trending: boolean;
  unlockPrerequisites?: OpportunityPrerequisites;
}

export interface WhyThisMatch {
  strongMatches: string[];
  skillsToImprove: string[];
  aiRecommendation: string;
  scoreBreakdown: {
    skillMatchScore: number;
    goalAlignmentScore: number;
    interestFitScore: number;
    experienceScore: number;
  };
}

export interface OpportunityMatchResult extends Opportunity {
  matchPercentage: number;
  matchTier: 'Elite Match' | 'Strong Match' | 'Good Match' | 'Developing Fit';
  isLocked: boolean;
  unlockCondition?: string;
  skillsAway: number;
  whyThisMatch: WhyThisMatch;
}

export interface OpportunityStats {
  totalOpportunities: number;
  bestMatchScore: number;
  unlockedCount: number;
  topInDemandSkills: string[];
}

export interface OpportunityMatchResponse {
  status: 'success' | 'error';
  stats: OpportunityStats;
  data: OpportunityMatchResult[];
}

export interface OpportunityFilterState {
  searchQuery: string;
  category: string;
  minMatchScore: number;
  experienceLevel: string;
  location: string;
}

export interface AgentAnalysisReport {
  id: string;
  userId: string;
  readinessScore: number;
  readinessLabel: 'Building Foundation' | 'Growing' | 'Opportunity Ready' | 'Highly Prepared';
  summary: string;
  strengths: string[];
  growingAreas: string[];
  skillGaps: string[];
  recommendedSkills: string[];
  growthRoadmap: RoadmapPhase[];
  opportunityMatches: OpportunityMatchResult[] | any[];
  analyzedAt: string;
}

export interface NextBestAction {
  title: string;
  category: 'Skill Gap' | 'Project Build' | 'Peer Exchange' | 'Opportunity Apply';
  description: string;
  rationale: string;
  expectedReadinessGain: string;
  skillsImpacted: string[];
  estimatedEffort: string;
  targetRoute: string;
  ctaText: string;
}

export interface SkillCreditActivity {
  id: string;
  title: string;
  category: 'Contribution' | 'Peer Review' | 'Milestone' | 'Mentorship';
  amount: number;
  type: 'earned' | 'spent';
  timestamp: string;
}

export interface GrowthStreak {
  currentStreakDays: number;
  bestStreakDays: number;
  activeDaysThisWeek: boolean[];
  lastActiveDate: string;
}

export interface SmartNotification {
  id: string;
  type: 'match' | 'gap' | 'credit' | 'system';
  title: string;
  message: string;
  route?: string;
  createdAt: string;
}

export interface JourneyMilestone {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  active: boolean;
  date?: string;
}

export interface DashboardData {
  user: UserProfile;
  analysis: AgentAnalysisReport;
  stats: {
    skillsMappedCount: number;
    readinessScore: number;
    readinessLabel: string;
    skillCreditsBalance: number;
    unlockedOpportunitiesCount: number;
    totalOpportunitiesCount: number;
  };
  nextBestAction: NextBestAction;
  topOpportunities: OpportunityMatchResult[];
  skillCreditsHistory: SkillCreditActivity[];
  growthStreak: GrowthStreak;
  smartNotifications: SmartNotification[];
  journeyMilestones: JourneyMilestone[];
  communityActivities: {
    id: string;
    author: string;
    action: string;
    domain: string;
    timeAgo: string;
    avatarInitials: string;
  }[];
}

export interface AgentServiceItem {
  id: string;
  title: string;
  iconName: string;
  category: string;
  description: string;
  priceInr: number;
  executionTime: string;
  features: string[];
  samplePrompt: string;
}
export interface PremiumReportResult {
  serviceId: string;
  serviceTitle: string;
  generatedAt: string;
  executiveBriefing: string;
  keyInsights: {
    heading: string;
    detail: string;
  }[];
  strategicChecklist: string[];
  competitiveEdgeRating: string;
  estimatedStipendRange: string;
  txHash?: string;
  loraExplorerUrl?: string;
}

export interface SkillExchangeItem {
  id: string;
  type: 'offer' | 'request';
  title: string;
  author: string;
  authorRole: string;
  authorAvatar: string;
  category: string;
  tags: string[];
  rate: number;
  rateUnit: string;
  rating: number;
  reviewsCount: number;
  description: string;
  availability: string;
  sessionDuration: string;
  createdAt?: string;
}

export interface BookingReceipt {
  bookingId: string;
  exchangeId: string;
  exchangeTitle: string;
  mentorName: string;
  learnerName: string;
  creditsReserved: number;
  sessionTime: string;
  status: 'confirmed' | 'completed';
  meetingLink: string;
  timestamp: string;
}

export interface ApiResponse<T> {
  status: 'success' | 'error';
  message?: string;
  data?: T;
  result?: PremiumReportResult;
  receipt?: BookingReceipt;
  stats?: any;
  count?: number;
}

export type CredentialCategory = 
  | 'course_certificate'
  | 'professional_certification'
  | 'digital_badge'
  | 'coding_achievement'
  | 'contest_achievement'
  | 'other';

export type VerificationStatus = 
  | 'unverified'
  | 'verification_unavailable'
  | 'pending'
  | 'verified'
  | 'failed';

export interface CertificateCredential {
  id: string;
  userId: string;
  title: string;
  issuer: string;
  category: CredentialCategory;
  courseName?: string;
  issueDate: string;
  expiryDate?: string | null;
  skills: string[];
  credentialUrl: string;
  credentialId?: string | null;
  description?: string;
  featured: boolean;
  verificationStatus: VerificationStatus;
  evidenceType?: 'manual_url' | 'open_badge' | 'digital_record';
  createdAt: string;
  updatedAt: string;
}

export interface CourseListing {
  id: string;
  title: string;
  provider: string;
  officialUrl: string;
  sourceUrl: string;
  description: string;
  skills: string[];
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  learningFormat: string;
  courseCost: 'Free' | 'Paid';
  certificateAvailability: 'Free Certificate' | 'Paid Certificate' | 'Not Offered' | 'Unknown';
  certificateCost: string;
  lastChecked: string;
}

export type LearningPlanStatus = 'planned' | 'in_progress' | 'completed';

export interface UserCourseProgress {
  id: string;
  userId: string;
  courseId: string;
  status: LearningPlanStatus;
  targetCompletionDate?: string | null;
  progressPercent: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  course?: CourseListing;
}

