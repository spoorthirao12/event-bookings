import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/bookings', {
                    headers: { 'x-auth-token': token }
                });
                setBookings(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    if (loading) return <div className="text-center mt-10">Loading...</div>;

    return (
        <div className="min-h-screen bg-white/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-8 sm:py-12">
                <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">My Bookings</h1>
                <p className="text-gray-600 mb-8">Manage and track your event bookings</p>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                            <p className="text-gray-600">Loading bookings...</p>
                        </div>
                    </div>
                ) : bookings.length > 0 ? (
                    <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
                        <table className="w-full text-sm sm:text-base">
                            <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                                <tr>
                                    <th className="px-4 sm:px-6 py-4 text-left font-bold">Event</th>
                                    <th className="hidden sm:table-cell px-6 py-4 text-left font-bold">Date</th>
                                    <th className="hidden md:table-cell px-6 py-4 text-left font-bold">Location</th>
                                    <th className="px-4 sm:px-6 py-4 text-left font-bold">Tickets</th>
                                    <th className="px-4 sm:px-6 py-4 text-left font-bold">Total</th>
                                    <th className="px-4 sm:px-6 py-4 text-left font-bold">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {bookings.map((booking, index) => (
                                    <tr key={booking._id} className={index % 2 === 0 ? 'bg-white' : 'bg-indigo-50 hover:bg-indigo-100 transition-colors'}>
                                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                                            <div className="font-semibold text-gray-900 text-sm sm:text-base">{booking.event?.title}</div>
                                        </td>
                                        <td className="hidden sm:table-cell px-6 py-4 whitespace-nowrap">
                                            <div className="text-gray-600 text-sm">
                                                {booking.event?.date ? new Date(booking.event.date).toLocaleDateString() : 'N/A'}
                                            </div>
                                        </td>
                                        <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap">
                                            <div className="text-gray-600 text-sm">{booking.event?.location}</div>
                                        </td>
                                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                                            <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full font-semibold text-sm">{booking.tickets}</span>
                                        </td>
                                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                                            <div className="font-bold text-indigo-600">
                                                ₹{booking.event ? booking.tickets * booking.event.ticketPrice : 'N/A'}
                                            </div>
                                        </td>
                                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                                            <Link to={`/events/${booking.event?._id}`} className="text-indigo-600 hover:text-indigo-800 font-semibold hover:underline transition-colors">
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-12 bg-white rounded-xl shadow-lg">
                        <span className="text-6xl mb-4 inline-block">📭</span>
                        <p className="text-gray-600 text-lg mb-6">You haven't booked any events yet</p>
                        <Link to="/" className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg font-semibold transition-all">
                            Browse Events
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyBookings;
