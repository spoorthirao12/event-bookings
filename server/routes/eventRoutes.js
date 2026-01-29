import express from 'express';
import { getEvents, getEvent, createEvent, updateEvent, deleteEvent, getMyEvents, getEventAnalytics } from '../controllers/eventController.js';
import { verifyToken, isOrganizer } from '../middleware/authMiddleware.js';
import { validateEvent } from '../middleware/validation.js';

const router = express.Router();

router.get('/', getEvents);
router.get('/myevents', verifyToken, isOrganizer, getMyEvents);
router.get('/:id', getEvent);
router.get('/:id/analytics', verifyToken, isOrganizer, getEventAnalytics);
router.post('/', verifyToken, isOrganizer, validateEvent, createEvent);
router.put('/:id', verifyToken, isOrganizer, validateEvent, updateEvent);
router.delete('/:id', verifyToken, isOrganizer, deleteEvent);

export default router;
