import { Router } from 'express';
import { 
  getAllCourses, 
  getSingleCourse, 
  getUserCourses, 
  updateUserCourseProgress 
} from '../controllers/courseController.js';

const router = Router();

router.get('/', getAllCourses);
router.get('/:id', getSingleCourse);
router.get('/user/:userId', getUserCourses);
router.post('/user/progress', updateUserCourseProgress);

export default router;
