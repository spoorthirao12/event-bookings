import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [events, setEvents] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '', description: '', date: '', location: '', ticketPrice: 0, totalTickets: 0, category: '', image: ''
    });

    const fetchMyEvents = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/events/myevents', {
                headers: { 'x-auth-token': token }
            });
            setEvents(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchMyEvents();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/api/events', formData, {
                headers: { 'x-auth-token': token }
            });
            setShowForm(false);
            setFormData({ title: '', description: '', date: '', location: '', ticketPrice: 0, totalTickets: 0, category: '', image: '' });
            fetchMyEvents();
        } catch (err) {
            console.error(err);
            alert('Error creating event');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure?')) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/events/${id}`, {
                headers: { 'x-auth-token': token }
            });
            fetchMyEvents();
        } catch (err) {
            console.error(err);
            alert('Error deleting event');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="container mx-auto px-4 py-8">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-semibold text-gray-800">Organizer Dashboard</h1>
                        <p className="text-gray-500 text-sm">Manage your events</p>
                    </div>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700"
                    >
                        {showForm ? 'Cancel' : 'Create Event'}
                    </button>
                </div>

                {/* Create Event Form */}
                {showForm && (
                    <div className="bg-white p-6 rounded-md shadow mb-6">
                        <h2 className="text-xl font-medium mb-4 text-gray-800">New Event</h2>
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input placeholder="Title" required className="border p-2 rounded text-sm" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
                            <input placeholder="Category" className="border p-2 rounded text-sm" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} />
                            <input placeholder="Description" required className="border p-2 rounded text-sm md:col-span-2" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                            <input type="date" required className="border p-2 rounded text-sm" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
                            <input placeholder="Location" required className="border p-2 rounded text-sm" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} />
                            <input type="number" placeholder="Ticket Price" required className="border p-2 rounded text-sm" value={formData.ticketPrice} onChange={e => setFormData({ ...formData, ticketPrice: e.target.value })} />
                            <input type="number" placeholder="Total Tickets" required className="border p-2 rounded text-sm" value={formData.totalTickets} onChange={e => setFormData({ ...formData, totalTickets: e.target.value })} />
                            <input placeholder="Image URL" className="border p-2 rounded text-sm md:col-span-2" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} />
                            <button type="submit" className="bg-blue-600 text-white py-2 rounded-md md:col-span-2 hover:bg-blue-700">
                                Save Event
                            </button>
                        </form>
                    </div>
                )}

                {/* Events List */}
                <h2 className="text-xl font-medium mb-4 text-gray-800">Your Events</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {events.map(event => (
                        <div key={event._id} className="bg-white rounded-md shadow p-5 border">
                            <h3 className="font-semibold text-gray-800 mb-2">{event.title}</h3>
                            <p className="text-sm text-gray-600 mb-1">
                                Tickets: {event.bookedTickets} / {event.totalTickets}
                            </p>
                            <div className="w-full bg-gray-200 h-2 rounded mb-2">
                                <div
                                    className="bg-blue-500 h-2 rounded"
                                    style={{ width: `${(event.bookedTickets / event.totalTickets) * 100}%` }}
                                ></div>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">
                                Date: {new Date(event.date).toLocaleDateString()}
                            </p>
                            <button
                                onClick={() => handleDelete(event._id)}
                                className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                            >
                                Delete
                            </button>
                        </div>
                    ))}
                </div>

                {events.length === 0 && (
                    <p className="text-center text-gray-500 mt-10">No events created yet.</p>
                )}

            </div>
        </div>
    );
};

export default Dashboard;
