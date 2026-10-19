import { Request, Response } from 'express';
import { 
  filterCourses, 
  getCourseById, 
  getUserLearningPlan, 
  saveCourseProgress 
} from '../services/courseService.js';

/**
 * Handle GET /api/courses
 */
export const getAllCourses = (req: Request, res: Response): void => {
  try {
    const { provider, category, skill, difficulty, freeCourse, freeCertificate, search } = req.query;

    const filters = {
      provider: typeof provider === 'string' ? provider : undefined,
      category: typeof category === 'string' ? category : undefined,
      skill: typeof skill === 'string' ? skill : undefined,
      difficulty: typeof difficulty === 'string' ? difficulty : undefined,
      freeCourseOnly: freeCourse === 'true',
      freeCertOnly: freeCertificate === 'true',
      search: typeof search === 'string' ? search : undefined,
    };

    const courses = filterCourses(filters);

    res.status(200).json({
      status: 'success',
      count: courses.length,
      data: courses
    });
  } catch (error: any) {
    console.error('Error fetching courses:', error);
    res.status(500).json({
      status: 'error',
      message: error?.message || 'Failed to fetch courses catalog'
    });
  }
};

/**
 * Handle GET /api/courses/:id
 */
export const getSingleCourse = (req: Request, res: Response): void => {
  try {
    const idParam = req.params?.id;
    const id = typeof idParam === 'string' ? idParam : undefined;

    if (!id) {
      res.status(400).json({
        status: 'error',
        message: 'Course ID is required'
      });
      return;
    }

    const course = getCourseById(id);
    if (!course) {
      res.status(404).json({
        status: 'error',
        message: 'Course not found'
      });
      return;
    }

    res.status(200).json({
      status: 'success',
      data: course
    });
  } catch (error: any) {
    console.error('Error fetching course:', error);
    res.status(500).json({
      status: 'error',
      message: error?.message || 'Failed to fetch course'
    });
  }
};

/**
 * Handle GET /api/courses/user/:userId
 */
export const getUserCourses = (req: Request, res: Response): void => {
  try {
    const userIdParam = req.params?.userId;
    const userId = typeof userIdParam === 'string' ? userIdParam : 'bsn_demo_student_01';

    const plan = getUserLearningPlan(userId);

    res.status(200).json({
      status: 'success',
      count: plan.length,
      data: plan
    });
  } catch (error: any) {
    console.error('Error fetching user learning plan:', error);
    res.status(500).json({
      status: 'error',
      message: error?.message || 'Failed to fetch learning plan'
    });
  }
};

/**
 * Handle POST /api/courses/user/progress
 */
export const updateUserCourseProgress = (req: Request, res: Response): void => {
  try {
    const { userId, courseId, status, targetCompletionDate, progressPercent, notes } = req.body || {};

    if (!courseId) {
      res.status(400).json({
        status: 'error',
        message: 'courseId is required'
      });
      return;
    }

    const targetUserId = userId || 'bsn_demo_student_01';
    const updated = saveCourseProgress(targetUserId, String(courseId), {
      status: status || 'planned',
      targetCompletionDate,
      progressPercent: typeof progressPercent === 'number' ? progressPercent : undefined,
      notes
    });

    res.status(200).json({
      status: 'success',
      message: 'Course learning progress saved',
      data: updated
    });
  } catch (error: any) {
    console.error('Error updating course progress:', error);
    res.status(500).json({
      status: 'error',
      message: error?.message || 'Failed to save course progress'
    });
  }
};
