import Event from '../models/Event.js';

// Get All Events with pagination and search
export const getEvents = async (req, res) => {
    try {
        const { page = 1, limit = 10, search = '', category = '' } = req.query;
        const skip = (page - 1) * limit;
        
        // Build filter
        const filter = {};
        if (search) filter.title = { $regex: search, $options: 'i' };
        if (category) filter.category = category;
        
        const events = await Event.find(filter)
            .populate('organizer', 'username')
            .limit(limit * 1)
            .skip(skip);
            
        const total = await Event.countDocuments(filter);
        
        res.json({
            events,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total
        });
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// Get Single Event
export const getEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id).populate('organizer', 'username');
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.json(event);
    } catch (err) {
        if (err.kind === 'ObjectId') return res.status(404).json({ message: 'Event not found' });
        res.status(500).json({ message: 'Server Error' });
    }
};

// Create Event
export const createEvent = async (req, res) => {
    try {
        const { title, description, date, location, ticketPrice, totalTickets, category, image } = req.body;

        // Create new event
        const newEvent = new Event({
            title,
            description,
            date,
            location,
            organizer: req.user.id,
            ticketPrice,
            totalTickets,
            category,
            image
        });

        const event = await newEvent.save();
        res.json(event);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Update Event
export const updateEvent = async (req, res) => {
    try {
        const { title, description, date, location, ticketPrice, totalTickets, category, image } = req.body;
        
        let event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        if (event.organizer.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized to update this event' });
        }

        event.title = title || event.title;
        event.description = description || event.description;
        event.date = date || event.date;
        event.location = location || event.location;
        event.ticketPrice = ticketPrice || event.ticketPrice;
        event.totalTickets = totalTickets || event.totalTickets;
        event.category = category || event.category;
        event.image = image || event.image;

        await event.save();
        res.json(event);
    } catch (err) {
        if (err.kind === 'ObjectId') return res.status(404).json({ message: 'Event not found' });
        res.status(500).json({ message: 'Server Error' });
    }
};

// Delete Event
export const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) return res.status(404).json({ message: 'Event not found' });

        // Check user
        if (event.organizer.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await event.deleteOne();

        res.json({ message: 'Event removed' });
    } catch (err) {
        if (err.kind === 'ObjectId') return res.status(404).json({ message: 'Event not found' });
        res.status(500).send('Server Error');
    }
};

// Get My Events (Organizer)
export const getMyEvents = async (req, res) => {
    try {
        const events = await Event.find({ organizer: req.user.id });
        res.json(events);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// Get Event Analytics (Organizer)
export const getEventAnalytics = async (req, res) => {
    try {
        const eventId = req.params.id;
        const event = await Event.findById(eventId).populate('organizer');

        if (!event) return res.status(404).json({ message: 'Event not found' });

        if (event.organizer._id.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        // Import Booking at top of file
        const Booking = (await import('../models/Booking.js')).default;

        const bookings = await Booking.find({ event: eventId });
        const confirmedBookings = bookings.filter(b => b.status === 'confirmed');
        const cancelledBookings = bookings.filter(b => b.status === 'cancelled');

        const totalRevenue = confirmedBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
        const refundAmount = cancelledBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

        res.json({
            event: {
                title: event.title,
                date: event.date,
                location: event.location
            },
            analytics: {
                totalTickets: event.totalTickets,
                bookedTickets: event.bookedTickets,
                availableTickets: event.totalTickets - event.bookedTickets,
                totalBookings: bookings.length,
                confirmedBookings: confirmedBookings.length,
                cancelledBookings: cancelledBookings.length,
                totalRevenue,
                refundAmount,
                netRevenue: totalRevenue - refundAmount
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
};
