import fs from 'fs';
import path from 'path';
import { resolveDataFilePath } from '../utils/dataPath.js';

const getCoursesFilePath = (): string => resolveDataFilePath('courses.json');
const getUserCoursesFilePath = (): string => resolveDataFilePath('userCourses.json');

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
}

export interface EnrichedUserCourse extends UserCourseProgress {
  course?: CourseListing;
}

let memoryCourses: CourseListing[] = [];
let memoryUserCourses: UserCourseProgress[] = [];

/**
 * Read all courses
 */
export function readCourses(): CourseListing[] {
  const filePath = getCoursesFilePath();
  try {
    if (!fs.existsSync(filePath)) return memoryCourses;
    const raw = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(raw);
    if (Array.isArray(data)) {
      memoryCourses = data as CourseListing[];
      return memoryCourses;
    }
  } catch (err: any) {
    console.error(`[courseService] Error reading courses from ${filePath}:`, err?.message || err);
  }
  return memoryCourses;
}

/**
 * Filter courses by criteria
 */
export function filterCourses(filters: {
  provider?: string;
  category?: string;
  skill?: string;
  difficulty?: string;
  freeCourseOnly?: boolean;
  freeCertOnly?: boolean;
  search?: string;
}): CourseListing[] {
  let list = readCourses();

  if (filters.provider && filters.provider !== 'all') {
    const provLower = filters.provider.toLowerCase();
    list = list.filter(c => c.provider.toLowerCase().includes(provLower));
  }

  if (filters.category && filters.category !== 'all') {
    const catLower = filters.category.toLowerCase();
    list = list.filter(c => c.category.toLowerCase().includes(catLower));
  }

  if (filters.skill && filters.skill !== 'all') {
    const skillLower = filters.skill.toLowerCase();
    list = list.filter(c => c.skills.some(s => s.toLowerCase() === skillLower));
  }

  if (filters.difficulty && filters.difficulty !== 'all') {
    list = list.filter(c => c.difficulty.toLowerCase() === filters.difficulty?.toLowerCase());
  }

  if (filters.freeCourseOnly) {
    list = list.filter(c => c.courseCost === 'Free');
  }

  if (filters.freeCertOnly) {
    list = list.filter(c => c.certificateAvailability === 'Free Certificate');
  }

  if (filters.search && filters.search.trim()) {
    const q = filters.search.trim().toLowerCase();
    list = list.filter(c => 
      c.title.toLowerCase().includes(q) ||
      c.provider.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.skills.some(s => s.toLowerCase().includes(q))
    );
  }

  return list;
}

/**
 * Get course by ID
 */
export function getCourseById(id: string): CourseListing | null {
  const courses = readCourses();
  return courses.find(c => c.id === id) || null;
}

/**
 * Read user course progress
 */
export function readUserCourses(): UserCourseProgress[] {
  const filePath = getUserCoursesFilePath();
  try {
    if (!fs.existsSync(filePath)) return memoryUserCourses;
    const raw = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(raw);
    if (Array.isArray(data)) {
      memoryUserCourses = data as UserCourseProgress[];
      return memoryUserCourses;
    }
  } catch (err: any) {
    console.error(`[courseService] Error reading user courses from ${filePath}:`, err?.message || err);
  }
  return memoryUserCourses;
}

/**
 * Write user course progress
 */
export function writeUserCourses(items: UserCourseProgress[]): boolean {
  memoryUserCourses = items;
  const filePath = getUserCoursesFilePath();
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(items, null, 2), 'utf-8');
    return true;
  } catch (err: any) {
    console.warn(`[courseService] Could not write user courses to ${filePath}; kept in memory.`);
    return false;
  }
}

/**
 * Get user course progress enriched with course details
 */
export function getUserLearningPlan(userId: string): EnrichedUserCourse[] {
  const userCourses = readUserCourses().filter(uc => uc.userId === userId);
  const courses = readCourses();

  return userCourses.map(uc => {
    const course = courses.find(c => c.id === uc.courseId);
    return {
      ...uc,
      course
    };
  });
}

/**
 * Save or update course progress in user's learning plan
 */
export function saveCourseProgress(
  userId: string,
  courseId: string,
  data: {
    status: LearningPlanStatus;
    targetCompletionDate?: string | null;
    progressPercent?: number;
    notes?: string;
  }
): EnrichedUserCourse {
  const all = readUserCourses();
  const existingIndex = all.findIndex(uc => uc.userId === userId && uc.courseId === courseId);
  const now = new Date().toISOString();

  let item: UserCourseProgress;

  if (existingIndex >= 0) {
    item = {
      ...all[existingIndex],
      status: data.status,
      targetCompletionDate: data.targetCompletionDate !== undefined ? data.targetCompletionDate : all[existingIndex].targetCompletionDate,
      progressPercent: typeof data.progressPercent === 'number' ? Math.min(100, Math.max(0, data.progressPercent)) : all[existingIndex].progressPercent,
      notes: data.notes !== undefined ? data.notes : all[existingIndex].notes,
      updatedAt: now
    };
    all[existingIndex] = item;
  } else {
    item = {
      id: `uc_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      userId,
      courseId,
      status: data.status || 'planned',
      targetCompletionDate: data.targetCompletionDate || null,
      progressPercent: typeof data.progressPercent === 'number' ? Math.min(100, Math.max(0, data.progressPercent)) : 0,
      notes: data.notes || '',
      createdAt: now,
      updatedAt: now
    };
    all.unshift(item);
  }

  writeUserCourses(all);
  const course = getCourseById(courseId) || undefined;
  return {
    ...item,
    course
  };
}
