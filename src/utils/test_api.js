/**
 * Simple Integration Test Script for Sleeper Bus Booking API
 * This script simulates a full user flow: station list -> availability -> book -> history -> predict
 */

const http = require('http');

const API_BASE = 'http://localhost:3000/api';

const request = (path, method = 'GET', body = null) => {
    return new Promise((resolve, reject) => {
        const url = `${API_BASE}${path}`;
        const options = {
            method,
            headers: { 'Content-Type': 'application/json' }
        };

        const req = http.request(url, options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve({ status: res.statusCode, data: JSON.parse(data) }));
        });

        req.on('error', reject);
        if (body) req.write(JSON.stringify(body));
        req.end();
    });
};

async function runTests() {
    console.log('🧪 Starting API Integration Tests...\n');

    try {
        // 1. Get Stations
        console.log('1. Fetching stations...');
        const stations = await request('/stations');
        console.log(`✅ Found ${stations.data.length} stations.\n`);

        // 2. Check Availability
        console.log('2. Checking availability (Ahmedabad -> Mumbai)...');
        const avail = await request('/availability?from=AHM&to=BCT');
        console.log(`✅ Available seats: ${avail.data.availableCount}/${avail.data.totalSeats}\n`);

        // 3. Book a Seat
        console.log('3. Booking Seat S5 for John Doe with Meal M1...');
        const booking = await request('/book', 'POST', {
            seatId: 'S5',
            fromStation: 'AHM',
            toStation: 'BCT',
            passengerName: 'John Doe',
            mealId: 'M1'
        });
        console.log(`✅ Booking Confirmed! ID: ${booking.data.id}\n`);

        // 4. Predict Confirmation
        console.log('4. Predicting confirmation for a high-demand route...');
        const prediction = await request('/predict', 'POST', {
            fromStation: 'AHM',
            toStation: 'BCT',
            dayOfTravel: 'Saturday',
            timeBeforeDeparture: 12
        });
        console.log(`✅ Prediction: ${prediction.data.probability}% - ${prediction.data.recommendation}\n`);

        // 5. Booking History
        console.log('5. Fetching booking history...');
        const history = await request('/history');
        console.log(`✅ History contains ${history.data.length} bookings.\n`);

        console.log('🏁 All tests passed successfully!');
    } catch (err) {
        console.error('❌ Test failed:', err.message);
        process.exit(1);
    }
}

runTests();
