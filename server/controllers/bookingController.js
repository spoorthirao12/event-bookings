import Booking from '../models/Booking.js';
import Event from '../models/Event.js';
import User from '../models/User.js';
import { sendBookingConfirmation, sendCancellationEmail } from '../services/emailService.js';

// Generate unique ticket number
const generateTicketNumber = () => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `TKT-${timestamp}-${random}`;
};

// Book Event
export const bookEvent = async (req, res) => {
    try {
        const { eventId, tickets } = req.body;
        const ticketCount = tickets || 1;

        const event = await Event.findById(eventId);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        if (event.bookedTickets + ticketCount > event.totalTickets) {
            return res.status(400).json({ message: 'Not enough tickets available' });
        }

        // Calculate total amount
        const totalAmount = event.ticketPrice * ticketCount;

        // Get user details for email
        const user = await User.findById(req.user.id);

        // Create Booking
        const booking = new Booking({
            user: req.user.id,
            event: eventId,
            tickets: ticketCount,
            ticketNumber: generateTicketNumber(),
            totalAmount: totalAmount,
            paymentStatus: 'paid'
        });

        await booking.save();

        // Update Event booked tickets
        event.bookedTickets += ticketCount;
        await event.save();

        // Send confirmation email
        if (user && user.email) {
            sendBookingConfirmation(user.email, user.username, event.title, {
                ticketNumber: booking.ticketNumber,
                tickets: ticketCount,
                totalAmount: totalAmount,
                bookingDate: booking.bookingDate
            });
        }

        res.json(booking);

    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

// Get My Bookings
export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.id }).populate('event').populate('user', 'username email');
        res.json(bookings);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Cancel Booking
export const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('event')
            .populate('user');
        
        if (!booking) return res.status(404).json({ message: 'Booking not found' });

        if (booking.user._id.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized to cancel this booking' });
        }

        if (booking.status === 'cancelled') {
            return res.status(400).json({ message: 'Booking already cancelled' });
        }

        // Update booking status
        booking.status = 'cancelled';
        booking.paymentStatus = 'refunded';
        await booking.save();

        // Update event booked tickets
        const event = await Event.findById(booking.event._id);
        event.bookedTickets -= booking.tickets;
        await event.save();

        // Send cancellation email
        if (booking.user && booking.user.email) {
            sendCancellationEmail(
                booking.user.email,
                booking.user.username,
                booking.event.title,
                booking.ticketNumber
            );
        }

        res.json({ message: 'Booking cancelled successfully', booking });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

// Get Booking Details (for ticket)
export const getBookingDetails = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('event')
            .populate('user', 'username email');

        if (!booking) return res.status(404).json({ message: 'Booking not found' });

        if (booking.user._id.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        res.json(booking);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};
