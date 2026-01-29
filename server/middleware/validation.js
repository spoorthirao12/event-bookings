// Input Validation Middleware

export const validateRegister = (req, res, next) => {
    const { username, email, password } = req.body;

    if (!username || username.trim().length < 2) {
        return res.status(400).json({ message: 'Username must be at least 2 characters' });
    }

    if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        return res.status(400).json({ message: 'Please provide a valid email address' });
    }

    if (!password || password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    next();
};

export const validateLogin = (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        return res.status(400).json({ message: 'Please provide a valid email address' });
    }

    if (!password) {
        return res.status(400).json({ message: 'Password is required' });
    }

    next();
};

export const validateEvent = (req, res, next) => {
    const { title, description, date, location, ticketPrice, totalTickets } = req.body;

    if (!title || title.trim().length < 3) {
        return res.status(400).json({ message: 'Event title must be at least 3 characters' });
    }

    if (!description || description.trim().length < 10) {
        return res.status(400).json({ message: 'Event description must be at least 10 characters' });
    }

    if (!date || new Date(date) < new Date()) {
        return res.status(400).json({ message: 'Event date must be in the future' });
    }

    if (!location || location.trim().length < 3) {
        return res.status(400).json({ message: 'Location must be at least 3 characters' });
    }

    if (!ticketPrice || ticketPrice < 0) {
        return res.status(400).json({ message: 'Ticket price must be a positive number' });
    }

    if (!totalTickets || totalTickets < 1) {
        return res.status(400).json({ message: 'Total tickets must be at least 1' });
    }

    next();
};

export const validateBooking = (req, res, next) => {
    const { eventId, tickets } = req.body;

    if (!eventId) {
        return res.status(400).json({ message: 'Event ID is required' });
    }

    const ticketCount = tickets || 1;
    if (ticketCount < 1 || ticketCount > 100) {
        return res.status(400).json({ message: 'Tickets must be between 1 and 100' });
    }

    next();
};
