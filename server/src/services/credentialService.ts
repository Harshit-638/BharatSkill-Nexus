import fs from 'fs';
import path from 'path';
import { resolveDataFilePath } from '../utils/dataPath.js';

const getFilePath = (): string => {
  return resolveDataFilePath('credentials.json');
};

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

export type CreateCredentialInput = Omit<CertificateCredential, 'id' | 'createdAt' | 'updatedAt'>;

let memoryCredentials: CertificateCredential[] = [];

/**
 * Read all credentials with safe memory fallback
 */
export function readCredentials(): CertificateCredential[] {
  const filePath = getFilePath();
  try {
    if (!fs.existsSync(filePath)) {
      return memoryCredentials;
    }
    const raw = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(raw);
    if (Array.isArray(data)) {
      memoryCredentials = data as CertificateCredential[];
      return memoryCredentials;
    }
  } catch (err: any) {
    console.error(`[credentialService] Error reading credentials from ${filePath}:`, err?.message || err);
  }
  return memoryCredentials;
}

/**
 * Write credentials safely to storage
 */
export function writeCredentials(items: CertificateCredential[]): boolean {
  memoryCredentials = items;
  const filePath = getFilePath();
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(items, null, 2), 'utf-8');
    return true;
  } catch (err: any) {
    console.warn(`[credentialService] Could not write to ${filePath} (${err?.message || err}); data kept in memory store.`);
    return false;
  }
}

/**
 * Filter and search credentials
 */
export function getCredentials(filters: {
  userId?: string;
  category?: string;
  issuer?: string;
  featured?: boolean;
  search?: string;
}): CertificateCredential[] {
  let list = readCredentials();

  if (filters.userId) {
    list = list.filter(c => c.userId === filters.userId);
  }

  if (filters.category && filters.category !== 'all') {
    list = list.filter(c => c.category === filters.category);
  }

  if (filters.issuer && filters.issuer !== 'all') {
    const issuerLower = filters.issuer.toLowerCase();
    list = list.filter(c => c.issuer.toLowerCase() === issuerLower);
  }

  if (typeof filters.featured === 'boolean') {
    list = list.filter(c => c.featured === filters.featured);
  }

  if (filters.search && filters.search.trim()) {
    const q = filters.search.trim().toLowerCase();
    list = list.filter(c => 
      c.title.toLowerCase().includes(q) ||
      c.issuer.toLowerCase().includes(q) ||
      (c.courseName && c.courseName.toLowerCase().includes(q)) ||
      c.skills.some(s => s.toLowerCase().includes(q))
    );
  }

  return list;
}

/**
 * Get credential by ID
 */
export function getCredentialById(id: string): CertificateCredential | null {
  const list = readCredentials();
  return list.find(c => c.id === id) || null;
}

/**
 * Create a new credential
 */
export function createCredential(input: CreateCredentialInput): CertificateCredential {
  const list = readCredentials();
  const now = new Date().toISOString();

  const newCredential: CertificateCredential = {
    ...input,
    id: `cred_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    skills: Array.isArray(input.skills) ? input.skills.filter(Boolean) : [],
    featured: Boolean(input.featured),
    verificationStatus: input.verificationStatus || 'unverified',
    createdAt: now,
    updatedAt: now
  };

  list.unshift(newCredential);
  writeCredentials(list);
  return newCredential;
}

/**
 * Update an existing credential
 */
export function updateCredential(id: string, updates: Partial<CertificateCredential>): CertificateCredential | null {
  const list = readCredentials();
  const index = list.findIndex(c => c.id === id);
  if (index === -1) return null;

  const current = list[index];
  const updated: CertificateCredential = {
    ...current,
    ...updates,
    id: current.id, // preserve immutable ID
    userId: current.userId, // preserve owner
    updatedAt: new Date().toISOString()
  };

  list[index] = updated;
  writeCredentials(list);
  return updated;
}

/**
 * Delete a credential
 */
export function deleteCredential(id: string): boolean {
  const list = readCredentials();
  const index = list.findIndex(c => c.id === id);
  if (index === -1) return false;

  list.splice(index, 1);
  writeCredentials(list);
  return true;
}

/**
 * Toggle featured-on-profile state, or set to an explicit boolean
 */
export function toggleCredentialFeatured(id: string, explicitState?: boolean): CertificateCredential | null {
  const list = readCredentials();
  const credential = list.find(c => c.id === id);
  if (!credential) return null;

  credential.featured = explicitState !== undefined ? explicitState : !credential.featured;
  credential.updatedAt = new Date().toISOString();
  writeCredentials(list);
  return credential;
}
