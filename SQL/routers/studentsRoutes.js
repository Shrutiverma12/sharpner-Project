import express from 'express';
import {
  addEntries,
  addingValuesToStudentAndIdentityTable,
  deleteEntry,
  getStudentById,
  getStudents,
  updateEntries,
} from '../controllers/studentController.js';

const router = express.Router();

router.get('/', getStudents);
router.get('/:id', getStudentById);
router.post('/add', addEntries);
router.put('/update/:id', updateEntries);
router.delete('/delete/:id', deleteEntry);
router.post('/addStudentWithCard', addingValuesToStudentAndIdentityTable);

export default router;
