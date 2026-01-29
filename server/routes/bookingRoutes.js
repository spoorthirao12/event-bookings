import express from 'express';
import { bookEvent, getMyBookings, cancelBooking, getBookingDetails } from '../controllers/bookingController.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { validateBooking } from '../middleware/validation.js';

const router = express.Router();

router.post('/', verifyToken, validateBooking, bookEvent);
router.get('/', verifyToken, getMyBookings);
router.get('/:id', verifyToken, getBookingDetails);
router.put('/:id/cancel', verifyToken, cancelBooking);

export default router;
