import express from 'express';
const router = express.Router();

import {
  getAllUsers,
  addUser,
  getUserById,
} from '../controllers/userController.js';

router.get('/', getAllUsers);
router.post('/', addUser);
router.get('/:id', getUserById);

export default router;
