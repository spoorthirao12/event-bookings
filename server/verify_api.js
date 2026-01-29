import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const runTest = async () => {
    try {
        console.log('1. Health Check...');
        const health = await axios.get(`${API_URL}/health`);
        console.log('Server Status:', health.data.status);

        console.log('\n2. Register Organizer...');
        const organizerRes = await axios.post(`${API_URL}/auth/register`, {
            username: 'Organizer1',
            email: `organizer_${Date.now()}@test.com`,
            password: 'password123',
            role: 'organizer'
        });
        const orgToken = organizerRes.data.token;
        console.log('Organizer Registered:', organizerRes.data.user.email);

        console.log('\n3. Create Event...');
        const eventRes = await axios.post(`${API_URL}/events`, {
            title: 'Test Event',
            description: 'This is a test event',
            date: new Date(),
            location: 'Test Location',
            ticketPrice: 50,
            totalTickets: 100,
            category: 'Tech'
        }, {
            headers: { 'x-auth-token': orgToken }
        });
        const eventId = eventRes.data._id;
        console.log('Event Created:', eventRes.data.title);

        console.log('\n4. Register User...');
        const userRes = await axios.post(`${API_URL}/auth/register`, {
            username: 'User1',
            email: `user_${Date.now()}@test.com`,
            password: 'password123',
            role: 'user'
        });
        const userToken = userRes.data.token;
        console.log('User Registered:', userRes.data.user.email);

        console.log('\n5. Book Event...');
        const bookingRes = await axios.post(`${API_URL}/bookings`, {
            eventId: eventId,
            tickets: 2
        }, {
            headers: { 'x-auth-token': userToken }
        });
        console.log('Booking Confirmed:', bookingRes.data._id, 'Tickets:', bookingRes.data.tickets);

        console.log('\n6. Verify Booking...');
        const myBookings = await axios.get(`${API_URL}/bookings`, {
            headers: { 'x-auth-token': userToken }
        });
        console.log('My Bookings Count:', myBookings.data.length);

        console.log('\nSUCCESS: All tests passed!');

    } catch (err) {
        console.error('TEST FAILED:', err.response?.data || err.message);
    }
};

runTest();
