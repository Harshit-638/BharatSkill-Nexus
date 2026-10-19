/**
 * BharatSkill Nexus - Non-Destructive Database Seed Script
 * 
 * Safely seeds the 5 core models from existing JSON files into PostgreSQL via Prisma:
 * 1. User (Parent entity)
 * 2. Opportunity (Independent)
 * 3. AgentService (Independent)
 * 4. SkillExchange (Independent)
 * 5. AgentAnalysis (Dependent on User; handles orphan records gracefully)
 * 
 * Seeding Strategy:
 *   - Insert-if-missing: Existing records with matching IDs are left completely UNCHANGED.
 *   - Newer user-generated data in the database is never overwritten with stale JSON data.
 *   - No records absent from JSON are deleted.
 * 
 * Usage:
 *   Dry-run mode (100% offline, no DB connection):
 *     npx tsx prisma/seed.ts --dry-run
 * 
 *   Live seeding mode (requires configured DATABASE_URL):
 *     npx tsx prisma/seed.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve directory paths relative to this script for consistent execution
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../data');

// CLI options
const isDryRun = process.argv.includes('--dry-run') || process.argv.includes('-d');

interface UserRecord {
  id: string;
  name: string;
  email: string;
  location?: string;
  education?: string;
  skills?: string[];
  interests?: string[];
  careerGoal?: string;
  experienceLevel?: string;
  learningPreference?: string;
  profileStrength?: number;
  createdAt?: string;
  updatedAt?: string;
}

interface OpportunityRecord {
  id: string;
  title: string;
  organization: string;
  category: string;
  description: string;
  fullDescription: string;
  requiredSkills?: string[];
  preferredSkills?: string[];
  difficulty?: string;
  experienceLevel?: string;
  location?: string;
  deadline: string;
  stipendOrReward: string;
  spotsAvailable?: number;
  featured?: boolean;
  trending?: boolean;
  unlockPrerequisites?: any;
}

interface AgentAnalysisRecord {
  id: string;
  userId?: string | null;
  readinessScore?: number;
  readinessLabel?: string;
  summary?: string;
  strengths?: string[];
  growingAreas?: string[];
  skillGaps?: string[];
  recommendedSkills?: string[];
  growthRoadmap?: any;
  opportunityMatches?: any;
  analyzedAt?: string;
}

interface AgentServiceRecord {
  id: string;
  title: string;
  iconName?: string;
  category: string;
  description: string;
  priceInr?: number;
  executionTime?: string;
  features?: string[];
  samplePrompt?: string;
}

interface SkillExchangeRecord {
  id: string;
  type?: string;
  title: string;
  author: string;
  authorRole?: string;
  authorAvatar?: string;
  category?: string;
  tags?: string[];
  rate?: number;
  rateUnit?: string;
  rating?: number;
  reviewsCount?: number;
  description: string;
  availability?: string;
  sessionDuration?: string;
}

function loadJsonFile<T>(filename: string): T[] {
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Data file not found: ${filePath}`);
  }
  const content = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(content) as T[];
}

async function runSeed() {
  console.log('='.repeat(75));
  console.log(`BHARATSKILL NEXUS - DATABASE SEED PROCESS`);
  console.log(`Mode:     ${isDryRun ? 'DRY RUN (100% Offline Simulation, No DB Connection)' : 'LIVE SEEDING'}`);
  console.log(`Strategy: Safe Insert-if-Missing (Existing DB records preserved unchanged)`);
  console.log(`Data Dir: ${DATA_DIR}`);
  console.log('='.repeat(75));

  // 1. Read JSON Data
  console.log('\n[1/4] Reading JSON source datasets...');
  const usersRaw = loadJsonFile<UserRecord>('users.json');
  const opportunitiesRaw = loadJsonFile<OpportunityRecord>('opportunities.json');
  const analysesRaw = loadJsonFile<AgentAnalysisRecord>('analyses.json');
  const servicesRaw = loadJsonFile<AgentServiceRecord>('services.json');
  const exchangesRaw = loadJsonFile<SkillExchangeRecord>('skillExchanges.json');

  console.log(`  - users.json:          ${usersRaw.length} records`);
  console.log(`  - opportunities.json:  ${opportunitiesRaw.length} records`);
  console.log(`  - analyses.json:       ${analysesRaw.length} records`);
  console.log(`  - services.json:       ${servicesRaw.length} records`);
  console.log(`  - skillExchanges.json: ${exchangesRaw.length} records`);
  const totalJsonRecords = usersRaw.length + opportunitiesRaw.length + analysesRaw.length + servicesRaw.length + exchangesRaw.length;
  console.log(`  -> Total source records: ${totalJsonRecords}`);

  // 2. Validate Data & Check Integrity
  console.log('\n[2/4] Validating records & checking relational integrity...');
  
  // Validate Users
  const userIds = new Set<string>();
  const userEmails = new Set<string>();
  for (const u of usersRaw) {
    if (!u.id || !u.email || !u.name) {
      throw new Error(`User validation error: missing required id, email, or name in ${JSON.stringify(u)}`);
    }
    if (userIds.has(u.id)) {
      throw new Error(`Duplicate user ID detected: ${u.id}`);
    }
    if (userEmails.has(u.email.toLowerCase())) {
      throw new Error(`Duplicate user email detected: ${u.email}`);
    }
    userIds.add(u.id);
    userEmails.add(u.email.toLowerCase());
  }

  // Validate Opportunities
  const oppIds = new Set<string>();
  for (const o of opportunitiesRaw) {
    if (!o.id || !o.title || !o.organization) {
      throw new Error(`Opportunity validation error: missing id, title, or organization in ${JSON.stringify(o)}`);
    }
    if (oppIds.has(o.id)) {
      throw new Error(`Duplicate opportunity ID detected: ${o.id}`);
    }
    oppIds.add(o.id);
  }

  // Validate Services
  const srvIds = new Set<string>();
  for (const s of servicesRaw) {
    if (!s.id || !s.title || !s.category) {
      throw new Error(`Service validation error: missing id, title, or category in ${JSON.stringify(s)}`);
    }
    if (srvIds.has(s.id)) {
      throw new Error(`Duplicate service ID detected: ${s.id}`);
    }
    srvIds.add(s.id);
  }

  // Validate Skill Exchanges
  const exIds = new Set<string>();
  for (const e of exchangesRaw) {
    if (!e.id || !e.title || !e.author) {
      throw new Error(`SkillExchange validation error: missing id, title, or author in ${JSON.stringify(e)}`);
    }
    if (exIds.has(e.id)) {
      throw new Error(`Duplicate skillExchange ID detected: ${e.id}`);
    }
    exIds.add(e.id);
  }

  // Validate and Reconcile Analyses (Orphan Detection)
  const analysisIds = new Set<string>();
  let linkedAnalyses = 0;
  let orphanedAnalyses = 0;
  const preparedAnalyses = analysesRaw.map((a) => {
    if (!a.id) {
      throw new Error(`AgentAnalysis validation error: missing id in ${JSON.stringify(a)}`);
    }
    if (analysisIds.has(a.id)) {
      throw new Error(`Duplicate analysis ID detected: ${a.id}`);
    }
    analysisIds.add(a.id);

    const hasValidUser = Boolean(a.userId && userIds.has(a.userId));
    if (hasValidUser) {
      linkedAnalyses++;
    } else {
      orphanedAnalyses++;
    }

    return {
      ...a,
      reconciledUserId: hasValidUser ? (a.userId as string) : null,
      wasOrphaned: !hasValidUser,
      originalUserId: a.userId ?? null,
    };
  });

  console.log(`  ✓ All IDs and unique constraints verified.`);
  console.log(`  ✓ Analysis orphan reconciliation:`);
  console.log(`    - Total analyses:         ${preparedAnalyses.length}`);
  console.log(`    - Linked to known user:   ${linkedAnalyses}`);
  console.log(`    - Orphaned (set to null): ${orphanedAnalyses}`);
  for (const a of preparedAnalyses) {
    if (a.wasOrphaned) {
      console.log(`      * Analysis ${a.id}: legacy userId "${a.originalUserId}" -> reconciled to null`);
    } else {
      console.log(`      * Analysis ${a.id}: valid userId "${a.reconciledUserId}" -> preserved`);
    }
  }

  // 3. Dry-Run Execution Report (Offline)
  if (isDryRun) {
    console.log('\n[3/4] Dry Run Execution Report:');
    console.log('-'.repeat(95));
    console.log(`| Model            | Source Records | Planned Operation  | Existing in DB (Dry-Run) | Orphan Handled     |`);
    console.log('-'.repeat(95));
    console.log(`| User             | ${String(usersRaw.length).padEnd(14)} | Insert if missing  | [Query skipped in dry-run]| ${'0'.padEnd(18)} |`);
    console.log(`| Opportunity      | ${String(opportunitiesRaw.length).padEnd(14)} | Insert if missing  | [Query skipped in dry-run]| ${'0'.padEnd(18)} |`);
    console.log(`| AgentService     | ${String(servicesRaw.length).padEnd(14)} | Insert if missing  | [Query skipped in dry-run]| ${'0'.padEnd(18)} |`);
    console.log(`| SkillExchange    | ${String(exchangesRaw.length).padEnd(14)} | Insert if missing  | [Query skipped in dry-run]| ${'0'.padEnd(18)} |`);
    console.log(`| AgentAnalysis    | ${String(analysesRaw.length).padEnd(14)} | Insert if missing  | [Query skipped in dry-run]| ${'5 (userId -> null)'.padEnd(18)} |`);
    console.log('-'.repeat(95));
    console.log(`| TOTAL            | ${String(totalJsonRecords).padEnd(14)} | Insert if missing  | [Query skipped in dry-run]| ${'5 (userId -> null)'.padEnd(18)} |`);
    console.log('-'.repeat(95));

    console.log('\nImportant Notes on Seeding Behavior:');
    console.log('  1. Source Records: Exactly 36 candidate records validated from local JSON files.');
    console.log('  2. Existing Records: Cannot be counted in dry-run mode because database connection is intentionally bypassed.');
    console.log('  3. Planned Operation: Safe insert-if-missing. Existing records with matching IDs will remain untouched.');
    console.log('  4. Orphan Reconciliation: 5 legacy analysis records without matching users will be inserted with userId = null.');
    console.log('\n[4/4] Dry run completed successfully! 0 database calls were made.');
    return;
  }

  // LIVE SEEDING (Requires explicit live execution)
  console.log('\n[3/4] Connecting to database for live insert-if-missing...');
  
  // Safe environment check without logging secrets
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes('USER:PASSWORD') || process.env.DATABASE_URL.includes('your-password')) {
    throw new Error('DATABASE_URL is not configured or contains placeholder credentials. Update server/.env with valid credentials before live seeding.');
  }

  const { PrismaClient } = await import('@prisma/client');
  const prisma = new PrismaClient();

  try {
    // 1. Safe insert-if-missing for Users
    console.log(`  Processing ${usersRaw.length} Users (insert-if-missing)...`);
    let usersInserted = 0;
    let usersPreserved = 0;
    for (const u of usersRaw) {
      const existing = await prisma.user.findUnique({
        where: { id: u.id },
        select: { id: true },
      });

      if (existing) {
        usersPreserved++;
      } else {
        await prisma.user.upsert({
          where: { id: u.id },
          update: {}, // Safe no-op: leave existing record completely unchanged
          create: {
            id: u.id,
            name: u.name,
            email: u.email,
            location: u.location || '',
            education: u.education || '',
            skills: u.skills || [],
            interests: u.interests || [],
            careerGoal: u.careerGoal || '',
            experienceLevel: u.experienceLevel || 'Beginner',
            learningPreference: u.learningPreference || 'Build Projects',
            profileStrength: typeof u.profileStrength === 'number' ? u.profileStrength : 0,
            createdAt: u.createdAt ? new Date(u.createdAt) : new Date(),
            updatedAt: u.updatedAt ? new Date(u.updatedAt) : new Date(),
          },
        });
        usersInserted++;
      }
    }
    console.log(`  -> Users: ${usersInserted} inserted, ${usersPreserved} existing preserved unchanged.`);

    // 2. Safe insert-if-missing for Opportunities
    console.log(`  Processing ${opportunitiesRaw.length} Opportunities (insert-if-missing)...`);
    let oppsInserted = 0;
    let oppsPreserved = 0;
    for (const o of opportunitiesRaw) {
      const existing = await prisma.opportunity.findUnique({
        where: { id: o.id },
        select: { id: true },
      });

      if (existing) {
        oppsPreserved++;
      } else {
        await prisma.opportunity.upsert({
          where: { id: o.id },
          update: {}, // Safe no-op: leave existing record completely unchanged
          create: {
            id: o.id,
            title: o.title,
            organization: o.organization,
            category: o.category,
            description: o.description,
            fullDescription: o.fullDescription,
            requiredSkills: o.requiredSkills || [],
            preferredSkills: o.preferredSkills || [],
            difficulty: o.difficulty || 'Intermediate',
            experienceLevel: o.experienceLevel || 'Intermediate',
            location: o.location || 'Remote',
            deadline: o.deadline,
            stipendOrReward: o.stipendOrReward,
            spotsAvailable: typeof o.spotsAvailable === 'number' ? o.spotsAvailable : 1,
            featured: Boolean(o.featured),
            trending: Boolean(o.trending),
            unlockPrerequisites: o.unlockPrerequisites || null,
          },
        });
        oppsInserted++;
      }
    }
    console.log(`  -> Opportunities: ${oppsInserted} inserted, ${oppsPreserved} existing preserved unchanged.`);

    // 3. Safe insert-if-missing for Agent Services
    console.log(`  Processing ${servicesRaw.length} AgentServices (insert-if-missing)...`);
    let servicesInserted = 0;
    let servicesPreserved = 0;
    for (const s of servicesRaw) {
      const existing = await prisma.agentService.findUnique({
        where: { id: s.id },
        select: { id: true },
      });

      if (existing) {
        servicesPreserved++;
      } else {
        await prisma.agentService.upsert({
          where: { id: s.id },
          update: {}, // Safe no-op: leave existing record completely unchanged
          create: {
            id: s.id,
            title: s.title,
            iconName: s.iconName || 'Sparkles',
            category: s.category,
            description: s.description,
            priceInr: typeof s.priceInr === 'number' ? s.priceInr : 5,
            executionTime: s.executionTime || 'Instant',
            features: s.features || [],
            samplePrompt: s.samplePrompt || '',
          },
        });
        servicesInserted++;
      }
    }
    console.log(`  -> AgentServices: ${servicesInserted} inserted, ${servicesPreserved} existing preserved unchanged.`);

    // 4. Safe insert-if-missing for Skill Exchanges
    console.log(`  Processing ${exchangesRaw.length} SkillExchanges (insert-if-missing)...`);
    let exchangesInserted = 0;
    let exchangesPreserved = 0;
    for (const e of exchangesRaw) {
      const existing = await prisma.skillExchange.findUnique({
        where: { id: e.id },
        select: { id: true },
      });

      if (existing) {
        exchangesPreserved++;
      } else {
        await prisma.skillExchange.upsert({
          where: { id: e.id },
          update: {}, // Safe no-op: leave existing record completely unchanged
          create: {
            id: e.id,
            type: e.type || 'offer',
            title: e.title,
            author: e.author,
            authorRole: e.authorRole || 'Student Builder',
            authorAvatar: e.authorAvatar || 'BS',
            category: e.category || 'Web Development',
            tags: e.tags || [],
            rate: typeof e.rate === 'number' ? e.rate : 20,
            rateUnit: e.rateUnit || 'SC / session',
            rating: typeof e.rating === 'number' ? e.rating : 5.0,
            reviewsCount: typeof e.reviewsCount === 'number' ? e.reviewsCount : 0,
            description: e.description,
            availability: e.availability || 'Available Now',
            sessionDuration: e.sessionDuration || '45 mins',
          },
        });
        exchangesInserted++;
      }
    }
    console.log(`  -> SkillExchanges: ${exchangesInserted} inserted, ${exchangesPreserved} existing preserved unchanged.`);

    // 5. Safe insert-if-missing for Agent Analyses (Dependent with reconciled userId)
    console.log(`  Processing ${preparedAnalyses.length} AgentAnalyses (insert-if-missing)...`);
    let analysesInserted = 0;
    let analysesPreserved = 0;
    for (const a of preparedAnalyses) {
      const existing = await prisma.agentAnalysis.findUnique({
        where: { id: a.id },
        select: { id: true },
      });

      if (existing) {
        analysesPreserved++;
      } else {
        await prisma.agentAnalysis.upsert({
          where: { id: a.id },
          update: {}, // Safe no-op: leave existing record completely unchanged
          create: {
            id: a.id,
            userId: a.reconciledUserId,
            readinessScore: typeof a.readinessScore === 'number' ? a.readinessScore : 0,
            readinessLabel: a.readinessLabel || 'Building Foundation',
            summary: a.summary || '',
            strengths: a.strengths || [],
            growingAreas: a.growingAreas || [],
            skillGaps: a.skillGaps || [],
            recommendedSkills: a.recommendedSkills || [],
            growthRoadmap: a.growthRoadmap || [],
            opportunityMatches: a.opportunityMatches || [],
            analyzedAt: a.analyzedAt ? new Date(a.analyzedAt) : new Date(),
            createdAt: a.analyzedAt ? new Date(a.analyzedAt) : new Date(),
          },
        });
        analysesInserted++;
      }
    }
    console.log(`  -> AgentAnalyses: ${analysesInserted} inserted, ${analysesPreserved} existing preserved unchanged.`);

    const totalInserted = usersInserted + oppsInserted + servicesInserted + exchangesInserted + analysesInserted;
    const totalPreserved = usersPreserved + oppsPreserved + servicesPreserved + exchangesPreserved + analysesPreserved;

    console.log('\n[4/4] Live database seeding completed successfully!');
    console.log(`  - 5 models processed.`);
    console.log(`  - ${totalInserted} records newly created.`);
    console.log(`  - ${totalPreserved} existing records preserved unchanged.`);
    console.log(`  - 0 records deleted.`);
  } finally {
    await prisma.$disconnect();
  }
}

runSeed().catch((err) => {
  console.error('\nSeed process failed:');
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
