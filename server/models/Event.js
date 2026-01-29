import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    ticketPrice: { type: Number, required: true },
    totalTickets: { type: Number, required: true },
    bookedTickets: { type: Number, default: 0 },
    category: { type: String },
    image: { type: String, default: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30' }
}, { timestamps: true });

export default mongoose.model('Event', eventSchema);
