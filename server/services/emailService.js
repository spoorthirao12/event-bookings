import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create transporter
const transporter = nodemailer.createTransport({
    service: 'gmail', // or your email service
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

// Send booking confirmation email
export const sendBookingConfirmation = async (userEmail, userName, eventTitle, bookingDetails) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: 'Booking Confirmation - Event Ticket',
            html: `
                <h2>Booking Confirmation</h2>
                <p>Hi ${userName},</p>
                <p>Your booking has been confirmed! Here are your booking details:</p>
                <hr />
                <p><strong>Event:</strong> ${eventTitle}</p>
                <p><strong>Ticket Number:</strong> ${bookingDetails.ticketNumber}</p>
                <p><strong>Number of Tickets:</strong> ${bookingDetails.tickets}</p>
                <p><strong>Total Amount:</strong> $${bookingDetails.totalAmount}</p>
                <p><strong>Booking Date:</strong> ${new Date(bookingDetails.bookingDate).toLocaleDateString()}</p>
                <hr />
                <p>Please keep your ticket number safe. You will need it at the event.</p>
                <p>Thank you for booking with us!</p>
                <p>Best regards,<br/>Event Booking Team</p>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log('Booking confirmation email sent to:', userEmail);
    } catch (err) {
        console.error('Error sending email:', err);
    }
};

// Send booking cancellation email
export const sendCancellationEmail = async (userEmail, userName, eventTitle, ticketNumber) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: 'Booking Cancellation Confirmation',
            html: `
                <h2>Booking Cancelled</h2>
                <p>Hi ${userName},</p>
                <p>Your booking has been cancelled. Here are the details:</p>
                <hr />
                <p><strong>Event:</strong> ${eventTitle}</p>
                <p><strong>Ticket Number:</strong> ${ticketNumber}</p>
                <p><strong>Cancellation Date:</strong> ${new Date().toLocaleDateString()}</p>
                <hr />
                <p>A full refund will be processed to your original payment method within 5-7 business days.</p>
                <p>Thank you!</p>
                <p>Best regards,<br/>Event Booking Team</p>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log('Cancellation email sent to:', userEmail);
    } catch (err) {
        console.error('Error sending email:', err);
    }
};

// Send event reminder email
export const sendEventReminder = async (userEmail, userName, eventTitle, eventDate, eventLocation) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: 'Event Reminder - ' + eventTitle,
            html: `
                <h2>Event Reminder</h2>
                <p>Hi ${userName},</p>
                <p>This is a friendly reminder about your upcoming event!</p>
                <hr />
                <p><strong>Event:</strong> ${eventTitle}</p>
                <p><strong>Date:</strong> ${new Date(eventDate).toLocaleDateString()} at ${new Date(eventDate).toLocaleTimeString()}</p>
                <p><strong>Location:</strong> ${eventLocation}</p>
                <hr />
                <p>Don't forget to bring your ticket. See you there!</p>
                <p>Best regards,<br/>Event Booking Team</p>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log('Event reminder email sent to:', userEmail);
    } catch (err) {
        console.error('Error sending email:', err);
    }
};

export default transporter;
