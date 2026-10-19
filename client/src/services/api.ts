import { 
  HealthResponse, 
  UserProfile, 
  OnboardingFormData, 
  AgentAnalysisReport, 
  Opportunity,
  OpportunityMatchResult,
  OpportunityMatchResponse,
  DashboardData,
  AgentServiceItem,
  PremiumReportResult,
  SkillExchangeItem,
  BookingReceipt,
  ApiResponse,
  CertificateCredential,
  CourseListing,
  UserCourseProgress 
} from '../types/api';

const API_BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '' : 'http://localhost:5000');

/**
 * Fetch backend API health status
 */
export async function getHealthStatus(): Promise<HealthResponse> {
  const url = `${API_BASE_URL}/api/health`;
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Server returned status ${response.status}: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Save user profile (POST /api/profile)
 */
export async function saveProfile(data: OnboardingFormData): Promise<ApiResponse<UserProfile>> {
  const url = `${API_BASE_URL}/api/profile`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Server error (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch user profile by ID (GET /api/profile/:id)
 */
export async function fetchProfile(id: string): Promise<ApiResponse<UserProfile>> {
  const url = `${API_BASE_URL}/api/profile/${id}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to fetch profile (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch user profile by Email (GET /api/profile?email=...)
 */
export async function fetchProfileByEmail(email: string): Promise<ApiResponse<UserProfile>> {
  const url = `${API_BASE_URL}/api/profile?email=${encodeURIComponent(email)}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Profile not found for ${email}`);
  }

  return response.json();
}

/**
 * Run autonomous agent analysis on user profile (POST /api/agent/analyze)
 */
export async function runAgentAnalysis(profile: UserProfile): Promise<ApiResponse<AgentAnalysisReport>> {
  const url = `${API_BASE_URL}/api/agent/analyze`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(profile),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Agent analysis failed (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch existing agent analysis by User ID (GET /api/agent/analysis/:userId)
 */
export async function fetchAgentAnalysis(userId: string): Promise<ApiResponse<AgentAnalysisReport>> {
  const url = `${API_BASE_URL}/api/agent/analysis/${userId}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `No analysis found for ${userId}`);
  }

  return response.json();
}

/**
 * Fetch all opportunities without personalized matching (GET /api/opportunities)
 */
export async function fetchOpportunities(): Promise<ApiResponse<Opportunity[]>> {
  const url = `${API_BASE_URL}/api/opportunities`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to fetch opportunities (${response.status})`);
  }

  return response.json();
}

/**
 * Run AI Opportunity Matching against a user profile (POST /api/opportunities/match)
 */
export async function fetchMatchedOpportunities(profile?: UserProfile | null): Promise<OpportunityMatchResponse> {
  const url = `${API_BASE_URL}/api/opportunities/match`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(profile || {}),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to match opportunities (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch single opportunity by ID (GET /api/opportunities/:id)
 */
export async function fetchOpportunityById(id: string): Promise<ApiResponse<Opportunity>> {
  const url = `${API_BASE_URL}/api/opportunities/${id}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Opportunity not found (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch consolidated dashboard data (POST /api/dashboard or GET /api/dashboard/:userId)
 */
export async function fetchDashboardData(profile?: UserProfile | null): Promise<ApiResponse<DashboardData>> {
  const url = `${API_BASE_URL}/api/dashboard`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(profile || {}),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to load dashboard data (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch available premium agent services catalog (GET /api/payments/services)
 */
export async function fetchAgentServices(): Promise<ApiResponse<AgentServiceItem[]>> {
  const url = `${API_BASE_URL}/api/payments/services`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to load agent services (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch premium service result (GET /api/payments/result/:serviceId)
 */
export async function fetchPremiumReport(serviceId: string): Promise<ApiResponse<PremiumReportResult>> {
  const url = `${API_BASE_URL}/api/payments/result/${serviceId}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to load premium report (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch all peer skill exchanges (GET /api/skill-exchange)
 */
export async function fetchSkillExchanges(): Promise<ApiResponse<SkillExchangeItem[]>> {
  const url = `${API_BASE_URL}/api/skill-exchange`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to fetch skill exchanges (${response.status})`);
  }

  return response.json();
}

/**
 * Post a new skill exchange listing (POST /api/skill-exchange/create)
 */
export async function postNewSkillExchange(item: Partial<SkillExchangeItem>): Promise<ApiResponse<SkillExchangeItem>> {
  const url = `${API_BASE_URL}/api/skill-exchange/create`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(item),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to create listing (${response.status})`);
  }

  return response.json();
}

/**
 * Book a 1-on-1 session or claim bounty (POST /api/skill-exchange/book)
 */
export async function bookPeerSession(exchangeId: string, learnerName: string, scheduledTime?: string): Promise<ApiResponse<any>> {
  const url = `${API_BASE_URL}/api/skill-exchange/book`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ exchangeId, learnerName, scheduledTime }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to book session (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch certificate credentials with optional filters (GET /api/credentials)
 */
export async function fetchCredentials(filters?: {
  userId?: string;
  category?: string;
  issuer?: string;
  featured?: boolean;
  search?: string;
}): Promise<ApiResponse<CertificateCredential[]>> {
  const params = new URLSearchParams();
  if (filters?.userId) params.append('userId', filters.userId);
  if (filters?.category && filters.category !== 'all') params.append('category', filters.category);
  if (filters?.issuer && filters.issuer !== 'all') params.append('issuer', filters.issuer);
  if (typeof filters?.featured === 'boolean') params.append('featured', String(filters.featured));
  if (filters?.search) params.append('search', filters.search);

  const query = params.toString();
  const url = `${API_BASE_URL}/api/credentials${query ? `?${query}` : ''}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to fetch credentials (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch a single credential by ID (GET /api/credentials/:id)
 */
export async function fetchCredentialById(id: string): Promise<ApiResponse<CertificateCredential>> {
  const url = `${API_BASE_URL}/api/credentials/${id}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Credential not found (${response.status})`);
  }

  return response.json();
}

/**
 * Add a new certificate credential to vault (POST /api/credentials)
 */
export async function createCertificateCredential(item: Partial<CertificateCredential>): Promise<ApiResponse<CertificateCredential>> {
  const url = `${API_BASE_URL}/api/credentials`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to create credential (${response.status})`);
  }

  return response.json();
}

/**
 * Update a credential in vault (PUT /api/credentials/:id)
 */
export async function updateCertificateCredential(id: string, updates: Partial<CertificateCredential>): Promise<ApiResponse<CertificateCredential>> {
  const url = `${API_BASE_URL}/api/credentials/${id}`;

  const response = await fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to update credential (${response.status})`);
  }

  return response.json();
}

/**
 * Delete a credential from vault (DELETE /api/credentials/:id)
 */
export async function deleteCertificateCredential(id: string): Promise<ApiResponse<void>> {
  const url = `${API_BASE_URL}/api/credentials/${id}`;

  const response = await fetch(url, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to delete credential (${response.status})`);
  }

  return response.json();
}

/**
 * Toggle featured-on-profile state (PATCH /api/credentials/:id/featured)
 */
export async function toggleFeaturedCredential(id: string): Promise<ApiResponse<CertificateCredential>> {
  const url = `${API_BASE_URL}/api/credentials/${id}/featured`;

  const response = await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to toggle showcase status (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch courses catalog with filters (GET /api/courses)
 */
export async function fetchCourses(filters?: {
  provider?: string;
  category?: string;
  skill?: string;
  difficulty?: string;
  freeCourse?: boolean;
  freeCertificate?: boolean;
  search?: string;
}): Promise<ApiResponse<CourseListing[]>> {
  const params = new URLSearchParams();
  if (filters?.provider && filters.provider !== 'all') params.append('provider', filters.provider);
  if (filters?.category && filters.category !== 'all') params.append('category', filters.category);
  if (filters?.skill && filters.skill !== 'all') params.append('skill', filters.skill);
  if (filters?.difficulty && filters.difficulty !== 'all') params.append('difficulty', filters.difficulty);
  if (filters?.freeCourse) params.append('freeCourse', 'true');
  if (filters?.freeCertificate) params.append('freeCertificate', 'true');
  if (filters?.search) params.append('search', filters.search);

  const query = params.toString();
  const url = `${API_BASE_URL}/api/courses${query ? `?${query}` : ''}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to fetch courses (${response.status})`);
  }

  return response.json();
}

/**
 * Fetch user's course learning plan (GET /api/courses/user/:userId)
 */
export async function fetchUserLearningPlan(userId: string): Promise<ApiResponse<UserCourseProgress[]>> {
  const url = `${API_BASE_URL}/api/courses/user/${userId}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to load learning plan (${response.status})`);
  }

  return response.json();
}

/**
 * Save or update user's course learning progress (POST /api/courses/user/progress)
 */
export async function saveCourseLearningProgress(payload: {
  userId: string;
  courseId: string;
  status: string;
  targetCompletionDate?: string | null;
  progressPercent?: number;
  notes?: string;
}): Promise<ApiResponse<UserCourseProgress>> {
  const url = `${API_BASE_URL}/api/courses/user/progress`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to update learning progress (${response.status})`);
  }

  return response.json();
}

export { API_BASE_URL };
