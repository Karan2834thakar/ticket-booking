const bookingService = require('../services/bookingService');
const { STATIONS, MEALS } = require('../data/mockData');

class BookingController {
    getStations(req, res) {
        res.json(STATIONS);
    }

    getMeals(req, res) {
        res.json(MEALS);
    }

    listSeats(req, res) {
        const { from, to } = req.query;
        if (!from || !to) {
            return res.status(400).json({ error: 'Need "from" and "to" station IDs' });
        }
        try {
            const seats = bookingService.getSeats(from, to);
            res.json(seats);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    bookSeat(req, res) {
        try {
            const booking = bookingService.bookSeat(req.body);
            res.status(201).json(booking);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    updateMeal(req, res) {
        const { bookingId } = req.params;
        const { mealId } = req.body;
        try {
            const updated = bookingService.updateMeal(bookingId, mealId);
            res.json(updated);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    cancelBooking(req, res) {
        const { bookingId } = req.params;
        try {
            const result = bookingService.cancelBooking(bookingId);
            res.json(result);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    getHistory(req, res) {
        res.json(bookingService.getHistory());
    }

    checkAvailability(req, res) {
        const { from, to } = req.query;
        try {
            const seats = bookingService.getSeats(from, to);
            const availableCount = seats.filter(s => s.isAvailable).length;
            res.json({ from, to, availableCount, totalSeats: seats.length });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    predictConfirmation(req, res) {
        try {
            const prediction = bookingService.predictConfirmation(req.body);
            res.json(prediction);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = new BookingController();
