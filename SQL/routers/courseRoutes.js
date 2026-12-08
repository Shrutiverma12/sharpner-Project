import express from 'express';
import {
  addCourse,
  addStudentsToCourses,
} from '../controllers/courseControllers.js';

const router = express.Router();

router.post('/add', addCourse);
router.get('/addStudentCourses', addStudentsToCourses);

export default router;
