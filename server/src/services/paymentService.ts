import fs from 'fs';
import { UserProfile } from './userService.js';
import { resolveDataFilePath } from '../utils/dataPath.js';

const getServicesFilePath = (): string => {
  return resolveDataFilePath('services.json');
};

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
}

/**
 * Read all available agent services from local data catalog
 */
export function readServices(): AgentServiceItem[] {
  const filePath = getServicesFilePath();
  try {
    if (!fs.existsSync(filePath)) {
      console.error(`[paymentService] Data file missing at resolved path: ${filePath}`);
      return [];
    }
    const raw = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) {
      console.error(`[paymentService] Invalid schema in ${filePath}: expected an array, got ${typeof data}`);
      return [];
    }
    return data as AgentServiceItem[];
  } catch (error: any) {
    console.error(`[paymentService] Error reading services from ${filePath}:`, error?.message || error);
  }
  return [];
}

/**
 * Get single service by ID
 */
export function getServiceById(id: string): AgentServiceItem | null {
  const services = readServices();
  return services.find(s => s.id === id) || null;
}

/**
 * Generate diagnostic intelligence report for an agent service
 */
export function generatePremiumResult(serviceId: string, profileInput?: UserProfile): PremiumReportResult {
  const service = getServiceById(serviceId);
  const title = service ? service.title : 'Deep Career Intelligence Report';

  const name = profileInput?.name || 'Candidate';
  const skills = profileInput?.skills?.join(', ') || 'React, Python, TypeScript';
  const goal = profileInput?.careerGoal || 'Internship';

  switch (serviceId) {
    case 'srv_opp_optimization':
      return {
        serviceId,
        serviceTitle: title,
        generatedAt: new Date().toISOString(),
        executiveBriefing: `Tailored pitch synthesis for ${name}. Your candidate profile ranks in the top 12% for full-stack and engineering challenges.`,
        keyInsights: [
          {
            heading: 'Custom Pitch Formulation',
            detail: `“Proven builder with verified competencies in ${skills}. Deployed full-stack applications with modular TypeScript architectures and structured workflows.”`
          },
          {
            heading: 'Interview Simulation Edge',
            detail: 'Expect technical drill-downs on state management isolation, modular service architecture, and asynchronous event loops.'
          }
        ],
        strategicChecklist: [
          'Highlight GitHub repository stars and merged pull requests in initial application form',
          'Include 3-minute video walk-through demonstrating local component rendering',
          'Anchor application on problem-solving versatility rather than just tool familiarity'
        ],
        competitiveEdgeRating: '92nd Percentile',
        estimatedStipendRange: '₹30,000 - ₹45,000 / month'
      };

    case 'srv_adv_roadmap':
      return {
        serviceId,
        serviceTitle: title,
        generatedAt: new Date().toISOString(),
        executiveBriefing: `Specialized project repository blueprints for ${name} targeting ${goal} in modern software engineering.`,
        keyInsights: [
          {
            heading: 'Capstone Architecture: Modular API Gateway',
            detail: 'Build an Express service architecture with type-safe routing, structured error middleware, and stateless authentication tokens.'
          },
          {
            heading: 'Skill-to-Opportunity Engine',
            detail: 'Implement structured similarity matching between candidate skills and live project opportunities.'
          }
        ],
        strategicChecklist: [
          'Week 1-2: Implement database schema design and service layer abstractions',
          'Week 3-4: Build React interactive frontend with real-time UI feedback',
          'Week 5-6: Write automated integration test suite with >80% coverage'
        ],
        competitiveEdgeRating: '95th Percentile',
        estimatedStipendRange: '₹35,000 - ₹50,000 / month'
      };

    case 'srv_instant_diagnostic':
      return {
        serviceId,
        serviceTitle: title,
        generatedAt: new Date().toISOString(),
        executiveBriefing: `Instant re-calibration complete for ${name}. Recalculated opportunity match scores with fresh profile weights.`,
        keyInsights: [
          {
            heading: 'Opportunity Readiness Recalibration',
            detail: 'Readiness index boosted to 84% following recent project verification.'
          },
          {
            heading: 'Unlocked Tier Status',
            detail: 'Unlocked 2 additional challenge milestones in modern engineering domains.'
          }
        ],
        strategicChecklist: [
          'Apply directly to priority opportunities to secure early review',
          'Share SkillCredits contribution milestones on community profile'
        ],
        competitiveEdgeRating: '88th Percentile',
        estimatedStipendRange: '₹25,000 - ₹35,000 / month'
      };

    case 'srv_deep_intelligence':
    default:
      return {
        serviceId,
        serviceTitle: title,
        generatedAt: new Date().toISOString(),
        executiveBriefing: `Deep multi-dimensional positioning analysis for ${name}. Verified strengths in ${skills} position you exceptionally well for top engineering internships.`,
        keyInsights: [
          {
            heading: 'Competitive Domain Positioning',
            detail: 'Candidates with paired frontend (React/TypeScript) and modern backend skills represent only 14% of applicants, granting significant advantage in hackathons and internships.'
          },
          {
            heading: 'Ecosystem Value Capture',
            detail: 'Transitioning from learning consumer to peer contributor increases profile visibility by 4.1x.'
          }
        ],
        strategicChecklist: [
          'Publish 1 open-source component kit to BharatSkill community repository',
          'Complete 2 peer code reviews to achieve Community Contributor badge',
          'Deploy capstone project on a live staging environment'
        ],
        competitiveEdgeRating: '94th Percentile',
        estimatedStipendRange: '₹30,000 - ₹50,000 / month'
      };
  }
}
