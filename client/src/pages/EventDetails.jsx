import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const EventDetails = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [tickets, setTickets] = useState(1);
    const [bookingSuccess, setBookingSuccess] = useState(false);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/events/${id}`);
                setEvent(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleBooking = async () => {
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/api/bookings',
                { eventId: id, tickets },
                { headers: { 'x-auth-token': token } }
            );
            setBookingSuccess(true);
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || 'Error booking ticket');
        }
    };

    if (loading) return <div className="text-center mt-10">Loading...</div>;
    if (!event) return <div className="text-center mt-10">Event not found</div>;

    return (
        <div className="min-h-screen bg-white/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-6 sm:py-8">
                <Link to="/" className="inline-flex items-center text-indigo-600 hover:text-indigo-700 mb-6 font-semibold transition-colors">&larr; Back to Events</Link>

                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                    <div className="relative h-64 sm:h-96 md:h-[28rem] overflow-hidden group">
                        <img 
                            src={event.image || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000'} 
                            alt={event.title} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            onError={(e) => {e.target.src = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000'}}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                        <div className="absolute bottom-4 right-4 bg-indigo-600 text-white px-4 py-2 rounded-full font-semibold text-sm sm:text-base">{event.category}</div>
                    </div>

                    <div className="p-6 sm:p-8 md:p-12">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-gray-900">{event.title}</h1>
                        <p className="text-gray-600 text-base sm:text-lg mb-8 leading-relaxed">{event.description}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                            <div className="space-y-6">
                                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center">
                                    <span className="text-2xl mr-3">ℹ️</span> Event Details
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-start">
                                        <span className="text-2xl mr-4">📅</span>
                                        <div>
                                            <p className="text-sm text-gray-500 font-semibold">DATE</p>
                                            <p className="text-lg font-semibold text-gray-900">{new Date(event.date).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-2xl mr-4">📍</span>
                                        <div>
                                            <p className="text-sm text-gray-500 font-semibold">LOCATION</p>
                                            <p className="text-lg font-semibold text-gray-900">{event.location}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-2xl mr-4">👤</span>
                                        <div>
                                            <p className="text-sm text-gray-500 font-semibold">ORGANIZER</p>
                                            <p className="text-lg font-semibold text-gray-900">{event.organizer?.username || 'Unknown'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center">
                                    <span className="text-2xl mr-3">🎫</span> Ticket Information
                                </h3>
                                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border-2 border-indigo-200">
                                    <p className="text-sm text-gray-600 mb-2">Price per ticket</p>
                                    <p className="text-4xl font-bold text-indigo-600 mb-4">₹{event.ticketPrice}</p>
                                    <div className="space-y-2">
                                        <p className="text-sm text-gray-600">
                                            <span className="font-semibold text-gray-900">{event.totalTickets - event.bookedTickets}</span> Available / <span className="font-semibold">{event.totalTickets}</span> Total
                                        </p>
                                        <div className="w-full bg-gray-300 rounded-full h-2 overflow-hidden">
                                            <div 
                                                className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-300"
                                                style={{ width: `${((event.totalTickets - event.bookedTickets) / event.totalTickets) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {bookingSuccess ? (
                            <div className="bg-green-50 border-2 border-green-400 text-green-800 px-6 py-4 rounded-xl flex items-start gap-4" role="alert">
                                <span className="text-3xl">✅</span>
                                <div>
                                    <p className="font-bold text-lg">Booking Successful!</p>
                                    <p>You have successfully booked {tickets} ticket(s) for this event.</p>
                                    <Link to="/my-bookings" className="text-green-700 font-semibold hover:underline mt-2 inline-block">View My Bookings →</Link>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 sm:p-8 rounded-xl border-2 border-indigo-200">
                                {user ? (
                                    <>
                                        <h3 className="text-2xl font-bold mb-6 text-gray-900">Book Your Tickets</h3>
                                        <div className="space-y-6">
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-3">Number of Tickets</label>
                                                <div className="flex items-center gap-4">
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        max="10"
                                                        value={tickets}
                                                        onChange={(e) => setTickets(parseInt(e.target.value))}
                                                        className="border-2 border-indigo-300 rounded-lg p-3 w-24 text-lg font-semibold focus:border-indigo-600 focus:outline-none transition-colors"
                                                    />
                                                    <div className="flex-1">
                                                        <p className="text-gray-600 text-sm">Total: <span className="text-2xl font-bold text-indigo-600">₹{event.ticketPrice * tickets}</span></p>
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                onClick={handleBooking}
                                                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 font-bold text-lg transition-all duration-200 transform hover:scale-105"
                                            >
                                                Confirm Booking - ₹{event.ticketPrice * tickets}
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <div className="text-center">
                                        <p className="text-gray-700 text-lg mb-4">Please log in to book tickets</p>
                                        <Link
                                            to="/login"
                                            className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 font-semibold transition-colors"
                                        >
                                            Go to Login
                                        </Link>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
