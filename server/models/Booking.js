import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    bookingDate: { type: Date, default: Date.now },
    status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
    tickets: { type: Number, default: 1 },
    ticketNumber: { type: String, unique: true },
    totalAmount: { type: Number },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'refunded'], default: 'paid' }
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);
