const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

// 1. List Stations
router.get('/stations', bookingController.getStations);

// 2. List Seats (with availability)
router.get('/seats', bookingController.listSeats);

// 3. Book Seat
router.post('/book', bookingController.bookSeat);

// 4. Update/Add Meal
router.patch('/booking/:bookingId/meal', bookingController.updateMeal);

// 5. Cancel Booking
router.delete('/booking/:bookingId', bookingController.cancelBooking);

// 6. Booking History
router.get('/history', bookingController.getHistory);

// 7. Availability Check (Summary)
router.get('/availability', bookingController.checkAvailability);

// 8. AI Prediction
router.post('/predict', bookingController.predictConfirmation);

// 9. List Meals
router.get('/meals', bookingController.getMeals);

module.exports = router;
