# Quick Integration & Testing Guide

## 🔌 Setup Instructions

### 1. Install Server Dependencies
```bash
cd server
npm install nodemailer
```

### 2. Configure Environment Variables
Create a `.env` file in the server directory:
```env
MONGO_URI=mongodb://localhost:27017/event-booking
JWT_SECRET=your_super_secret_key_change_this
PORT=5000

# Gmail Configuration (for email notifications)
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
```

### 3. Start the Server
```bash
cd server
npm run dev
```
Server should run on `http://localhost:5000`

### 4. Start the Client
```bash
cd client
npm run dev
```
Client should run on `http://localhost:5173` (or similar)

---

## 🧪 Testing Checklist

### User Authentication
- [ ] Register a new user (user role)
- [ ] Register another user as organizer
- [ ] Register another user as admin
- [ ] Login with valid credentials
- [ ] Try login with invalid credentials (should fail)

### Event Management (Organizer)
- [ ] Create a new event from dashboard
- [ ] Verify search and pagination work on home page
- [ ] Edit existing event from dashboard
- [ ] Delete event from dashboard
- [ ] View event analytics

### Event Booking (User)
- [ ] Search for events on home page
- [ ] Filter events by category
- [ ] Navigate through paginated results
- [ ] Click "View Details" on an event
- [ ] Book an event with multiple tickets
- [ ] Check "My Bookings" page
- [ ] Verify booking confirmation page displays
- [ ] Check email for booking confirmation
- [ ] Cancel a booking from My Bookings
- [ ] Verify cancellation email received

### Admin Dashboard
- [ ] Login as admin user
- [ ] Navigate to /admin
- [ ] View dashboard statistics
- [ ] Manage users (change roles, delete)
- [ ] View all events
- [ ] View all bookings
- [ ] Delete events from admin view
- [ ] Delete users

### Validation
- [ ] Try creating event without required fields (should fail)
- [ ] Try booking with invalid ticket count
- [ ] Try accessing admin routes as non-admin (should fail)
- [ ] Try editing event as non-organizer (should fail)

---

## 📊 API Endpoint Testing (Postman/Insomnia)

### Register User
```
POST http://localhost:5000/api/auth/register
Body (JSON):
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123",
  "role": "user"
}
```

### Login User
```
POST http://localhost:5000/api/auth/login
Body (JSON):
{
  "email": "test@example.com",
  "password": "password123"
}
Response includes: { token, user }
```

### Get Events with Search
```
GET http://localhost:5000/api/events?search=music&category=Music&page=1&limit=10
```

### Create Event (Organizer)
```
POST http://localhost:5000/api/events
Headers:
  x-auth-token: {your_token}
Body (JSON):
{
  "title": "Tech Conference 2024",
  "description": "Annual technology conference with industry experts",
  "date": "2024-03-15T10:00:00",
  "location": "San Francisco Convention Center",
  "ticketPrice": 50,
  "totalTickets": 500,
  "category": "Technology",
  "image": "https://..."
}
```

### Update Event (Organizer)
```
PUT http://localhost:5000/api/events/{eventId}
Headers:
  x-auth-token: {your_token}
Body: {same as create}
```

### Book Event (User)
```
POST http://localhost:5000/api/bookings
Headers:
  x-auth-token: {your_token}
Body (JSON):
{
  "eventId": "{eventId}",
  "tickets": 2
}
Response includes: {ticketNumber, totalAmount, ...}
```

### Get My Bookings (User)
```
GET http://localhost:5000/api/bookings
Headers:
  x-auth-token: {your_token}
```

### Cancel Booking (User)
```
PUT http://localhost:5000/api/bookings/{bookingId}/cancel
Headers:
  x-auth-token: {your_token}
```

### Get Event Analytics (Organizer)
```
GET http://localhost:5000/api/events/{eventId}/analytics
Headers:
  x-auth-token: {your_token}
Response includes: {totalTickets, bookedTickets, revenue, ...}
```

### Admin Endpoints
```
GET http://localhost:5000/api/admin/stats
GET http://localhost:5000/api/admin/users
GET http://localhost:5000/api/admin/events
GET http://localhost:5000/api/admin/bookings
DELETE http://localhost:5000/api/admin/users/{userId}
PUT http://localhost:5000/api/admin/users/{userId}/role
  Body: { "role": "organizer" }
DELETE http://localhost:5000/api/admin/events/{eventId}

Headers (for all): 
  x-auth-token: {admin_token}
```

---

## 🐛 Troubleshooting

### Email not sending?
- Check Gmail "App Password" is correct
- Enable "Less secure app access" if using personal password
- Verify EMAIL_USER and EMAIL_PASSWORD in .env

### Events not showing after creation?
- Check MongoDB connection
- Verify event date is in the future
- Check console for validation errors

### Can't update event?
- Ensure you're the event organizer
- Check that auth token is valid
- Verify token is passed as `x-auth-token` header

### Admin routes returning 403?
- Ensure user role is "admin"
- Check auth token is valid
- Verify token is passed in headers

### Search/Filter not working?
- Check API response format
- Ensure query parameters are URL encoded
- Verify backend is receiving parameters

---

## 📧 Email Configuration Details

### Using Gmail:
1. Enable 2-factor authentication on Gmail
2. Generate "App Password" from Google Account settings
3. Use the 16-character password in EMAIL_PASSWORD env variable

### Using Other Services:
Update the transporter in `/services/emailService.js`:
```javascript
// Example for SendGrid
import sgMail from '@sendgrid/mail';
sgMail.setApiKey(process.env.SENDGRID_API_KEY);
// Then send emails using sgMail instead of nodemailer
```

---

## 🎯 Key Features Quick Reference

| Feature | Endpoint | Auth Required | Role |
|---------|----------|---------------|------|
| Search Events | GET /api/events | No | Any |
| Create Event | POST /api/events | Yes | Organizer |
| Edit Event | PUT /api/events/:id | Yes | Organizer |
| Book Event | POST /api/bookings | Yes | User |
| Cancel Booking | PUT /api/bookings/:id/cancel | Yes | User |
| Event Analytics | GET /api/events/:id/analytics | Yes | Organizer |
| Admin Stats | GET /api/admin/stats | Yes | Admin |
| Manage Users | DELETE /api/admin/users/:id | Yes | Admin |

---

## 🚀 Deployment Considerations

1. Update API URLs from `http://localhost:5000` to production server
2. Set JWT_SECRET to a strong random string
3. Configure SMTP service (Gmail or SendGrid)
4. Use MongoDB Atlas for production database
5. Enable CORS for production domain
6. Set NODE_ENV=production
7. Use HTTPS in production
8. Implement rate limiting
9. Add request logging
10. Set up error monitoring (Sentry)

---

All features are implemented and ready for testing!
