import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [events, setEvents] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [activeTab, setActiveTab] = useState('stats');
    const [loading, setLoading] = useState(false);

    const fetchStats = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/admin/stats', {
                headers: { 'x-auth-token': token }
            });
            setStats(res.data);
        } catch (err) {
            console.error(err);
            alert('Error fetching stats');
        }
    };

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/admin/users', {
                headers: { 'x-auth-token': token }
            });
            setUsers(res.data);
        } catch (err) {
            console.error(err);
            alert('Error fetching users');
        } finally {
            setLoading(false);
        }
    };

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/admin/events', {
                headers: { 'x-auth-token': token }
            });
            setEvents(res.data);
        } catch (err) {
            console.error(err);
            alert('Error fetching events');
        } finally {
            setLoading(false);
        }
    };

    const fetchBookings = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/admin/bookings', {
                headers: { 'x-auth-token': token }
            });
            setBookings(res.data);
        } catch (err) {
            console.error(err);
            alert('Error fetching bookings');
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (userId) => {
        if (!confirm('Are you sure you want to delete this user?')) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/admin/users/${userId}`, {
                headers: { 'x-auth-token': token }
            });
            alert('User deleted successfully');
            fetchUsers();
        } catch (err) {
            console.error(err);
            alert('Error deleting user');
        }
    };

    const changeUserRole = async (userId, newRole) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put(`http://localhost:5000/api/admin/users/${userId}/role`, 
                { role: newRole },
                { headers: { 'x-auth-token': token } }
            );
            alert('User role updated successfully');
            fetchUsers();
        } catch (err) {
            console.error(err);
            alert('Error updating user role');
        }
    };

    const deleteEvent = async (eventId) => {
        if (!confirm('Are you sure you want to delete this event?')) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/admin/events/${eventId}`, {
                headers: { 'x-auth-token': token }
            });
            alert('Event deleted successfully');
            fetchEvents();
        } catch (err) {
            console.error(err);
            alert('Error deleting event');
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    if (!user || user.role !== 'admin') {
        return <div className="p-8 text-center text-red-500">Access Denied: Admin only</div>;
    }

    return (
        <div className="min-h-screen p-8 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-bold mb-8 text-gray-800">Admin Dashboard</h1>

                {/* Tabs */}
                <div className="flex gap-4 mb-8 border-b">
                    {['stats', 'users', 'events', 'bookings'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => {
                                setActiveTab(tab);
                                if (tab === 'users') fetchUsers();
                                if (tab === 'events') fetchEvents();
                                if (tab === 'bookings') fetchBookings();
                            }}
                            className={`px-6 py-3 font-semibold ${
                                activeTab === tab
                                    ? 'border-b-2 border-blue-500 text-blue-600'
                                    : 'text-gray-600 hover:text-gray-800'
                            }`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Stats Tab */}
                {activeTab === 'stats' && stats && (
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-gray-500 text-sm font-semibold">Total Users</h3>
                            <p className="text-3xl font-bold text-blue-600">{stats.totalUsers}</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-gray-500 text-sm font-semibold">Organizers</h3>
                            <p className="text-3xl font-bold text-green-600">{stats.totalOrganizers}</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-gray-500 text-sm font-semibold">Total Events</h3>
                            <p className="text-3xl font-bold text-purple-600">{stats.totalEvents}</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-gray-500 text-sm font-semibold">Total Bookings</h3>
                            <p className="text-3xl font-bold text-orange-600">{stats.totalBookings}</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-gray-500 text-sm font-semibold">Total Revenue</h3>
                            <p className="text-3xl font-bold text-red-600">${stats.totalRevenue.toFixed(2)}</p>
                        </div>
                    </div>
                )}

                {/* Users Tab */}
                {activeTab === 'users' && (
                    <div className="bg-white rounded-lg shadow overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Username</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Role</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u._id} className="border-t hover:bg-gray-50">
                                        <td className="px-6 py-3">{u.username}</td>
                                        <td className="px-6 py-3">{u.email}</td>
                                        <td className="px-6 py-3">
                                            <select
                                                value={u.role}
                                                onChange={(e) => changeUserRole(u._id, e.target.value)}
                                                className="px-3 py-1 border rounded-lg"
                                            >
                                                <option>user</option>
                                                <option>organizer</option>
                                                <option>admin</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-3">
                                            <button
                                                onClick={() => deleteUser(u._id)}
                                                className="text-red-600 hover:text-red-900 font-semibold"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Events Tab */}
                {activeTab === 'events' && (
                    <div className="bg-white rounded-lg shadow overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Title</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Organizer</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Tickets</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {events.map(event => (
                                    <tr key={event._id} className="border-t hover:bg-gray-50">
                                        <td className="px-6 py-3">{event.title}</td>
                                        <td className="px-6 py-3">{event.organizer?.username}</td>
                                        <td className="px-6 py-3">{new Date(event.date).toLocaleDateString()}</td>
                                        <td className="px-6 py-3">{event.bookedTickets}/{event.totalTickets}</td>
                                        <td className="px-6 py-3">
                                            <button
                                                onClick={() => deleteEvent(event._id)}
                                                className="text-red-600 hover:text-red-900 font-semibold"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Bookings Tab */}
                {activeTab === 'bookings' && (
                    <div className="bg-white rounded-lg shadow overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Ticket #</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">User</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Event</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Tickets</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.map(booking => (
                                    <tr key={booking._id} className="border-t hover:bg-gray-50">
                                        <td className="px-6 py-3 font-mono text-sm">{booking.ticketNumber}</td>
                                        <td className="px-6 py-3">{booking.user?.username}</td>
                                        <td className="px-6 py-3">{booking.event?.title}</td>
                                        <td className="px-6 py-3">{booking.tickets}</td>
                                        <td className="px-6 py-3">${booking.totalAmount?.toFixed(2)}</td>
                                        <td className="px-6 py-3">
                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                                booking.status === 'confirmed'
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-red-100 text-red-800'
                                            }`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
