import express from 'express';
import { addBus, availableSeat } from '../controllers/busControllers.js';

const router = express.Router();

router.post('/add', addBus);

router.get('/available/:seats', availableSeat);

export default router;
