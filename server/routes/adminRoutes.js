import express from 'express';
import {
    getAllUsers,
    deleteUser,
    changeUserRole,
    getAllEvents,
    deleteEventAdmin,
    getDashboardStats,
    getAllBookings
} from '../controllers/adminController.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Admin middleware
router.use(verifyToken, isAdmin);

// User management
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.put('/users/:id/role', changeUserRole);

// Event management
router.get('/events', getAllEvents);
router.delete('/events/:id', deleteEventAdmin);

// Booking management
router.get('/bookings', getAllBookings);

// Dashboard stats
router.get('/stats', getDashboardStats);

export default router;
