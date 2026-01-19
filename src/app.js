const express = require('express');
const cors = require('cors');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();

// Just the basics
app.use(cors());
app.use(express.json());

// Simple request logger
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
    next();
});

// Routes
app.use('/api', bookingRoutes);

// Root route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Sleeper Bus Ticket Booking API',
        endpoints: {
            stations: '/api/stations',
            seats: '/api/seats?from=AHM&to=BCT',
            book: '/api/book',
            availability: '/api/availability?from=AHM&to=BCT',
            history: '/api/history',
            predict: '/api/predict'
        }
    });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

module.exports = app;
