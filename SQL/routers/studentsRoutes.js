import express from 'express';
import {
  addEntries,
  deleteEntry,
  updateEntries,
} from '../controllers/studentController.js';

const router = express.Router();

router.post('/add', addEntries);
router.put('/update/:id', updateEntries);
router.delete('/delete/:id', deleteEntry);

export default router;
