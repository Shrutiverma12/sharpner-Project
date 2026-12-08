import express from 'express';
import { addBooking } from '../controllers/bookingControllers.js';

const router = express.Router();

router.post('/add', addBooking);

export default router;
