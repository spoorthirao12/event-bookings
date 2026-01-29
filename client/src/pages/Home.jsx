import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {
    const [filteredEvents, setFilteredEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        fetchEvents();
    }, [search, category, currentPage]);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const params = new URLSearchParams({
                page: currentPage,
                limit: 9,
                ...(search && { search }),
                ...(category && { category })
            });

            const res = await axios.get(`http://localhost:5000/api/events?${params}`);
            setFilteredEvents(res.data.events);
            setTotalPages(res.data.totalPages);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const today = new Date();
    const upcomingEvents = filteredEvents.filter(event => new Date(event.date) >= today);
    const completedEvents = filteredEvents.filter(event => new Date(event.date) < today);

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 py-8">

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-semibold text-gray-800">Explore Events</h1>
                    <p className="text-gray-500 text-sm mt-1">Search and discover events</p>
                </div>

                {/* Search & Filter */}
                <div className="bg-white p-5 rounded-md shadow mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <input
                            type="text"
                            placeholder="Search events..."
                            value={search}
                            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                            className="border p-2 rounded text-sm w-full focus:outline-none focus:border-blue-500"
                        />
                        <select
                            value={category}
                            onChange={(e) => { setCategory(e.target.value); setCurrentPage(1); }}
                            className="border p-2 rounded text-sm w-full focus:outline-none focus:border-blue-500"
                        >
                            <option value="">All Categories</option>
                            <option value="Technology">Technology</option>
                            <option value="Music">Music</option>
                            <option value="Sports">Sports</option>
                            <option value="Business">Business</option>
                            <option value="Education">Education</option>
                            <option value="Art">Art</option>
                        </select>
                    </div>
                </div>

                {/* Loading */}
                {loading ? (
                    <div className="text-center py-16 text-gray-500">
                        Loading events...
                    </div>
                ) : (
                    <>
                        {/* Upcoming Events */}
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">
                            {search || category ? 'Matching Events' : 'Upcoming Events'}
                        </h2>

                        {upcomingEvents.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
                                {upcomingEvents.map(event => (
                                    <div key={event._id} className="bg-white border rounded-md shadow-sm overflow-hidden">
                                        <img
                                            src={event.image || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000'}
                                            alt={event.title}
                                            className="w-full h-40 object-cover"
                                        />
                                        <div className="p-4">
                                            <h3 className="font-semibold text-gray-800 mb-1">{event.title}</h3>
                                            <p className="text-xs text-gray-500 mb-2">{event.category}</p>
                                            <p className="text-sm text-gray-600 mb-2 line-clamp-2">{event.description}</p>
                                            <p className="text-xs text-gray-500">📅 {new Date(event.date).toLocaleDateString()}</p>
                                            <p className="text-xs text-gray-500 mb-3">📍 {event.location}</p>

                                            <div className="flex justify-between items-center">
                                                <span className="font-semibold text-blue-600">₹{event.ticketPrice}</span>
                                                <Link
                                                    to={`/events/${event._id}`}
                                                    className="px-3 py-1.5 bg-blue-600 text-white rounded text-xs hover:bg-blue-700"
                                                >
                                                    View Details
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-sm mb-10">No upcoming events found.</p>
                        )}

                        {/* Completed Events */}
                        {completedEvents.length > 0 && (
                            <>
                                <h2 className="text-xl font-semibold text-gray-800 mb-4">Completed Events</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                    {completedEvents.map(event => (
                                        <div key={event._id} className="bg-white border rounded-md shadow-sm opacity-80">
                                            <img
                                                src={event.image || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000'}
                                                alt={event.title}
                                                className="w-full h-40 object-cover grayscale"
                                            />
                                            <div className="p-4">
                                                <h3 className="font-semibold text-gray-800 mb-1">{event.title}</h3>
                                                <p className="text-xs text-gray-500 mb-2">{event.category}</p>
                                                <p className="text-xs text-gray-500">📅 {new Date(event.date).toLocaleDateString()}</p>
                                                <p className="text-xs text-gray-500 mb-2">📍 {event.location}</p>
                                                <span className="text-sm text-gray-600 font-semibold">₹{event.ticketPrice}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex justify-center gap-2 mt-8">
                                <button
                                    onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                                    disabled={currentPage === 1}
                                    className="px-3 py-1 border rounded text-sm disabled:opacity-50"
                                >
                                    Prev
                                </button>
                                <span className="px-3 py-1 text-sm text-gray-600">
                                    Page {currentPage} / {totalPages}
                                </span>
                                <button
                                    onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                                    disabled={currentPage === totalPages}
                                    className="px-3 py-1 border rounded text-sm disabled:opacity-50"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Home;
