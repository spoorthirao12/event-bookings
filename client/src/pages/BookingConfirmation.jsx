import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const BookingConfirmation = () => {
    const { bookingId } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get(`http://localhost:5000/api/bookings/${bookingId}`, {
                    headers: { 'x-auth-token': token }
                });
                setBooking(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setError('Booking not found');
                setLoading(false);
            }
        };

        fetchBooking();
    }, [bookingId]);

    const handlePrint = () => {
        window.print();
    };

    const handleDownloadPDF = () => {
        // In a real app, you'd use a library like jsPDF to generate PDFs
        alert('PDF download functionality would be implemented here');
    };

    if (loading) return <div className="p-8 text-center">Loading...</div>;
    if (error) return <div className="p-8 text-center text-red-500">{error}</div>;
    if (!booking) return <div className="p-8 text-center">Booking not found</div>;

    return (
        <div className="min-h-screen p-8 bg-gray-50">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
                    <div className="text-center mb-6">
                        <h1 className="text-4xl font-bold text-green-600 mb-2">✓ Booking Confirmed!</h1>
                        <p className="text-gray-600">Your ticket has been successfully booked</p>
                    </div>

                    {/* Ticket Card */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 bg-gradient-to-r from-blue-50 to-purple-50 mb-6">
                        <div className="text-center mb-4">
                            <h2 className="text-2xl font-bold text-gray-800">{booking.event?.title}</h2>
                            <p className="text-gray-600 mt-2">{booking.event?.location}</p>
                        </div>

                        <div className="border-t border-b border-dashed border-gray-300 py-6 my-6 space-y-4">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Ticket Number:</span>
                                <span className="font-mono font-bold text-lg text-purple-600">{booking.ticketNumber}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Name:</span>
                                <span className="font-semibold">{booking.user?.username}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Email:</span>
                                <span className="text-sm">{booking.user?.email}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Number of Tickets:</span>
                                <span className="font-semibold">{booking.tickets}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Event Date:</span>
                                <span className="font-semibold">{new Date(booking.event?.date).toLocaleDateString()} {new Date(booking.event?.date).toLocaleTimeString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Total Amount:</span>
                                <span className="text-xl font-bold text-green-600">${booking.totalAmount?.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Status:</span>
                                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full font-semibold text-sm">{booking.status}</span>
                            </div>
                        </div>

                        <div className="text-center text-sm text-gray-600 pt-4">
                            <p>Booking Date: {new Date(booking.bookingDate).toLocaleDateString()}</p>
                        </div>
                    </div>

                    {/* Important Info */}
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded">
                        <h3 className="font-semibold text-blue-900 mb-2">Important Information:</h3>
                        <ul className="text-sm text-blue-800 space-y-1">
                            <li>• Please save your ticket number for future reference</li>
                            <li>• A confirmation email has been sent to your registered email address</li>
                            <li>• Arrive 15 minutes before the event starts</li>
                            <li>• You can cancel your booking up to 24 hours before the event</li>
                        </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 flex-wrap justify-center">
                        <button
                            onClick={handlePrint}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
                        >
                            Print Ticket
                        </button>
                        <button
                            onClick={handleDownloadPDF}
                            className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700"
                        >
                            Download PDF
                        </button>
                        <button
                            onClick={() => navigate('/my-bookings')}
                            className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700"
                        >
                            View All Bookings
                        </button>
                    </div>
                </div>

                {/* Return to Home */}
                <div className="text-center">
                    <button
                        onClick={() => navigate('/')}
                        className="text-blue-600 hover:text-blue-800 font-semibold"
                    >
                        ← Back to Home
                    </button>
                </div>
            </div>

            {/* Print Styles */}
            <style>{`
                @media print {
                    body { background: white; }
                    .no-print { display: none; }
                    .print-only { display: block; }
                }
            `}</style>
        </div>
    );
};

export default BookingConfirmation;
