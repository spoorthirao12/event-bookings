
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Event from './models/Event.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const events = [
    {
        title: 'Tech Conference 2025',
        description: 'The biggest tech conference of the year featuring top speakers from around the globe.',
        date: new Date('2025-06-15'),
        location: 'San Francisco, CA',
        ticketPrice: 299,
        totalTickets: 500,
        category: 'Technology',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Summer Music Festival',
        description: 'Three days of non-stop music, food, and fun under the sun.',
        date: new Date('2025-07-20'),
        location: 'Austin, TX',
        ticketPrice: 150,
        totalTickets: 2000,
        category: 'Music',
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Modern Art Gallery Opening',
        description: 'Experience the latest in contemporary art from emerging artists.',
        date: new Date('2025-05-10'),
        location: 'New York, NY',
        ticketPrice: 50,
        totalTickets: 100,
        category: 'Art',
        image: 'https://images.unsplash.com/photo-1561214115-6d2f1b0609fa?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'City Marathon 2025',
        description: 'Join thousands of runners in the annual city marathon.',
        date: new Date('2025-04-12'),
        location: 'Boston, MA',
        ticketPrice: 80,
        totalTickets: 5000,
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1552674605-5defe6aa44bb?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Full Stack Coding Bootcamp',
        description: 'Intensive 12-week bootcamp to become a full stack developer.',
        date: new Date('2025-09-01'),
        location: 'Online',
        ticketPrice: 100,
        totalTickets: 50,
        category: 'Education',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'International Food Carnival',
        description: 'Taste dishes from over 50 countries in one place.',
        date: new Date('2025-08-05'),
        location: 'Chicago, IL',
        ticketPrice: 20,
        totalTickets: 1000,
        category: 'Food & Drink',
        image: 'https://images.unsplash.com/photo-1555521572-a8e64c70cbdc?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Global Startup Summit',
        description: 'Connect with investors and entrepreneurs.',
        date: new Date('2025-10-15'),
        location: 'Seattle, WA',
        ticketPrice: 499,
        totalTickets: 300,
        category: 'Business',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Jazz Night Under the Stars',
        description: 'Smooth jazz evening at the city park.',
        date: new Date('2025-06-25'),
        location: 'New Orleans, LA',
        ticketPrice: 30,
        totalTickets: 200,
        category: 'Music',
        image: 'https://images.unsplash.com/photo-1516997343262-15f0651a1f97?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Mountain Yoga Retreat',
        description: 'A weekend of relaxation and yoga in the mountains.',
        date: new Date('2025-05-20'),
        location: 'Denver, CO',
        ticketPrice: 400,
        totalTickets: 20,
        category: 'Health',
        image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Esports Championship',
        description: 'Watch the best teams compete for the championship title.',
        date: new Date('2025-11-10'),
        location: 'Los Angeles, CA',
        ticketPrice: 60,
        totalTickets: 1500,
        category: 'Gaming',
        image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Annual Book Fair',
        description: 'Meet your favorite authors and discover new books.',
        date: new Date('2025-03-15'),
        location: 'Portland, OR',
        ticketPrice: 10,
        totalTickets: 800,
        category: 'Literature',
        image: 'https://images.unsplash.com/photo-1507842217343-583f7270bfba?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Independent Film Festival',
        description: 'Screening the best independent films of the year.',
        date: new Date('2025-09-10'),
        location: 'Park City, UT',
        ticketPrice: 45,
        totalTickets: 400,
        category: 'Film',
        image: 'https://images.unsplash.com/photo-1485095329183-d0797cdc5676?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Science & Tech Expo',
        description: 'Explore the future of science and technology.',
        date: new Date('2025-04-20'),
        location: 'Atlanta, GA',
        ticketPrice: 25,
        totalTickets: 1200,
        category: 'Education',
        image: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Stand-up Comedy Specials',
        description: 'A night of laughter with top comedians.',
        date: new Date('2025-02-28'),
        location: 'Chicago, IL',
        ticketPrice: 40,
        totalTickets: 300,
        category: 'Entertainment',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Photography Workshop',
        description: 'Master the art of photography with professionals.',
        date: new Date('2025-06-05'),
        location: 'Miami, FL',
        ticketPrice: 150,
        totalTickets: 15,
        category: 'Arts',
        image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Charity Gala Dinner',
        description: 'Raising funds for a noble cause.',
        date: new Date('2025-12-01'),
        location: 'Washington, DC',
        ticketPrice: 250,
        totalTickets: 200,
        category: 'Charity',
        image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Wine Tasting Experience',
        description: 'Sample the finest wines from the valley.',
        date: new Date('2025-09-25'),
        location: 'Napa Valley, CA',
        ticketPrice: 85,
        totalTickets: 50,
        category: 'Food & Drink',
        image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: '24-Hour Hackathon',
        description: 'Build amazing projects in 24 hours.',
        date: new Date('2025-03-20'),
        location: 'San Jose, CA',
        ticketPrice: 0,
        totalTickets: 100,
        category: 'Technology',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Dance Competition 2025',
        description: 'Talent showcase of the best dancers.',
        date: new Date('2025-07-15'),
        location: 'Las Vegas, NV',
        ticketPrice: 55,
        totalTickets: 600,
        category: 'Arts',
        image: 'https://images.unsplash.com/photo-1508700929628-666bc9536ec7?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Poetry Slam Night',
        description: 'Express yourself through words.',
        date: new Date('2025-02-14'),
        location: 'Brooklyn, NY',
        ticketPrice: 15,
        totalTickets: 80,
        category: 'Literature',
        image: 'https://images.unsplash.com/photo-1507842453233-76ab7bea8b8e?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'AI & Machine Learning Summit',
        description: 'Learn about the future of AI with industry leaders.',
        date: new Date('2026-02-28'),
        location: 'San Francisco, CA',
        ticketPrice: 350,
        totalTickets: 400,
        category: 'Technology',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Spring Music Festival 2026',
        description: 'Live performances from indie and mainstream artists.',
        date: new Date('2026-03-15'),
        location: 'Miami, FL',
        ticketPrice: 120,
        totalTickets: 3000,
        category: 'Music',
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Virtual Reality Experience Center',
        description: 'Immerse yourself in cutting-edge VR technology.',
        date: new Date('2026-02-15'),
        location: 'Las Vegas, NV',
        ticketPrice: 75,
        totalTickets: 500,
        category: 'Technology',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Culinary Masters Dinner',
        description: 'A gourmet dinner prepared by Michelin-starred chefs.',
        date: new Date('2026-03-22'),
        location: 'New York, NY',
        ticketPrice: 200,
        totalTickets: 100,
        category: 'Food & Drink',
        image: 'https://images.unsplash.com/photo-1555521572-a8e64c70cbdc?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Urban Street Art Tour',
        description: 'Explore the city\'s best street art with local artists.',
        date: new Date('2026-02-20'),
        location: 'Los Angeles, CA',
        ticketPrice: 35,
        totalTickets: 80,
        category: 'Art',
        image: 'https://images.unsplash.com/photo-1561214115-6d2f1b0609fa?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Half Marathon Sprint Challenge',
        description: 'Run a half marathon for fitness enthusiasts.',
        date: new Date('2026-03-10'),
        location: 'Chicago, IL',
        ticketPrice: 50,
        totalTickets: 1000,
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1552674605-5defe6aa44bb?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Blockchain & Crypto Conference',
        description: 'Discuss the future of blockchain technology.',
        date: new Date('2026-04-05'),
        location: 'Denver, CO',
        ticketPrice: 299,
        totalTickets: 600,
        category: 'Technology',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Comedy World Tour Stop',
        description: 'International comedians performing live.',
        date: new Date('2026-02-25'),
        location: 'Boston, MA',
        ticketPrice: 65,
        totalTickets: 450,
        category: 'Entertainment',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Designer Fashion Week',
        description: 'Latest trends from top international designers.',
        date: new Date('2026-03-05'),
        location: 'New York, NY',
        ticketPrice: 180,
        totalTickets: 300,
        category: 'Fashion',
        image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Digital Marketing Masterclass',
        description: 'Learn advanced digital marketing strategies.',
        date: new Date('2026-02-18'),
        location: 'Online',
        ticketPrice: 99,
        totalTickets: 200,
        category: 'Education',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Outdoor Adventure Summit',
        description: 'Adventure sports and outdoor activities expo.',
        date: new Date('2026-03-28'),
        location: 'Colorado Springs, CO',
        ticketPrice: 45,
        totalTickets: 500,
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1552674605-5defe6aa44bb?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Indie Film Premiere Night',
        description: 'Exclusive premiere of independent films.',
        date: new Date('2026-04-10'),
        location: 'Austin, TX',
        ticketPrice: 55,
        totalTickets: 250,
        category: 'Film',
        image: 'https://images.unsplash.com/photo-1485095329183-d0797cdc5676?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'AI & Machine Learning Expo 2026',
        description: 'Cutting-edge AI technologies and machine learning innovations on display.',
        date: new Date('2026-02-15'),
        location: 'San Jose, CA',
        ticketPrice: 199,
        totalTickets: 1000,
        category: 'Technology',
        image: 'https://images.unsplash.com/photo-1677442d019cecf856d257fcc23f128b7db59b22d?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Electronic Music Festival 2026',
        description: 'World-class DJs performing the hottest electronic music tracks.',
        date: new Date('2026-03-20'),
        location: 'Miami, FL',
        ticketPrice: 120,
        totalTickets: 3000,
        category: 'Music',
        image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'World Food Fair 2026',
        description: 'Experience culinary delights from chefs around the world.',
        date: new Date('2026-04-05'),
        location: 'Las Vegas, NV',
        ticketPrice: 35,
        totalTickets: 2500,
        category: 'Food & Drink',
        image: 'https://images.unsplash.com/photo-1504674900604-b32f565017e3?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Fitness & Wellness Expo',
        description: 'Transform your health with fitness experts and wellness coaches.',
        date: new Date('2026-02-28'),
        location: 'Portland, OR',
        ticketPrice: 40,
        totalTickets: 800,
        category: 'Health',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Gaming Summit 2026',
        description: 'The ultimate gaming experience with esports tournaments and gaming industry experts.',
        date: new Date('2026-03-10'),
        location: 'Los Angeles, CA',
        ticketPrice: 85,
        totalTickets: 1500,
        category: 'Gaming',
        image: 'https://images.unsplash.com/photo-1538481143235-5d8e50151194?auto=format&fit=crop&q=80&w=2670'
    },
    {
        title: 'Fashion Week 2026',
        description: 'Showcase of latest fashion trends from top designers.',
        date: new Date('2026-04-18'),
        location: 'New York, NY',
        ticketPrice: 150,
        totalTickets: 400,
        category: 'Fashion',
        image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=2670'
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        // Find or Create Organizer
        let organizer = await User.findOne({ role: 'organizer' });

        if (!organizer) {
            console.log('No organizer found, creating one...');
            const hashedPassword = await bcrypt.hash('123456', 10);
            organizer = new User({
                username: 'EventOrganizer',
                email: 'organizer@example.com',
                password: hashedPassword,
                role: 'organizer'
            });
            await organizer.save();
            console.log('Organizer created -> Email: organizer@example.com, Pass: 123456');
        }

        // Clear existing events? Maybe not, or yes to avoid duplicates? 
        // Let's delete all events to be clean
        await Event.deleteMany({});
        console.log('Cleared existing events.');

        // Add organizer to events
        const eventsWithOrganizer = events.map(event => ({
            ...event,
            organizer: organizer._id
        }));

        await Event.insertMany(eventsWithOrganizer);
        console.log('Events Seeded Successfully');

        mongoose.disconnect();
    } catch (err) {
        console.error(err);
        mongoose.disconnect();
    }
};

seedDB();
