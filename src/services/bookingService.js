const { STATIONS, MEALS, SEATS } = require('../data/mockData');
const { v4: uuidv4 } = require('uuid');

// Using a simple array to store bookings for this assignment
let bookings = [];

class BookingService {
    /**
     * Returns seats with their availability for a specific route segment
     */
    getSeats(fromStation, toStation) {
        // Check for overlapping bookings on the same seat
        return SEATS.map(seat => {
            const isBooked = bookings.some(b =>
                b.seatId === seat.id &&
                b.status === 'CONFIRMED' &&
                this._isOverlapping(b.fromStation, b.toStation, fromStation, toStation)
            );
            return { ...seat, isAvailable: !isBooked };
        });
    }

    /**
     * Basic logic to see if two station ranges overlap
     */
    _isOverlapping(s1, e1, s2, e2) {
        const seq1_start = STATIONS.find(s => s.id === s1).sequence;
        const seq1_end = STATIONS.find(s => s.id === e1).sequence;
        const seq2_start = STATIONS.find(s => s.id === s2).sequence;
        const seq2_end = STATIONS.find(s => s.id === e2).sequence;

        return (seq1_start < seq2_end && seq2_start < seq1_end);
    }

    /**
     * Create a new booking
     */
    bookSeat(data) {
        const { seatId, fromStation, toStation, passengerName, mealId } = data;

        // Validation
        const seat = SEATS.find(s => s.id === seatId);
        if (!seat) throw new Error('Invalid seat ID');

        const availableSeats = this.getSeats(fromStation, toStation);
        const selectedSeat = availableSeats.find(s => s.id === seatId);
        if (!selectedSeat.isAvailable) throw new Error('Seat already booked for this route');

        const booking = {
            id: uuidv4(),
            seatId,
            seatNumber: seat.number,
            passengerName,
            fromStation,
            toStation,
            mealId: mealId || null,
            status: 'CONFIRMED',
            bookingDate: new Date().toISOString(),
            totalAmount: seat.basePrice + (mealId ? MEALS.find(m => m.id === mealId).price : 0)
        };

        bookings.push(booking);
        return booking;
    }

    /**
     * Add or update meal for a booking
     */
    updateMeal(bookingId, mealId) {
        const booking = bookings.find(b => b.id === bookingId);
        if (!booking) throw new Error('Booking not found');

        const meal = MEALS.find(m => m.id === mealId);
        if (!meal) throw new Error('Invalid meal selections');

        booking.mealId = mealId;
        // Recalculate total if needed, but for mock we just update
        return booking;
    }

    /**
     * Cancel a booking
     */
    cancelBooking(bookingId) {
        const bookingIndex = bookings.findIndex(b => b.id === bookingId);
        if (bookingIndex === -1) throw new Error('Booking not found');

        bookings[bookingIndex].status = 'CANCELLED';
        return { message: 'Booking cancelled successfully', bookingId };
    }

    /**
     * Get booking history (all bookings for mock)
     */
    getHistory() {
        return bookings;
    }

    /**
     * The "AI" part: Predicts if a seat will get confirmed
     * Uses a weighted scoring model based on route distance, timing, and peak days.
     */
    predictConfirmation(data) {
        const { fromStation, toStation, dayOfTravel, timeBeforeDeparture } = data;

        // Starting with a high base probability and deducting based on bottlenecks
        let score = 0.90;

        // 1. How far are they going? (Normalized distance)
        const stationsList = STATIONS.map(s => s.id);
        const startIdx = stationsList.indexOf(fromStation);
        const endIdx = stationsList.indexOf(toStation);
        const distanceNorm = (endIdx - startIdx) / STATIONS.length;
        score -= (distanceNorm * 0.25);

        // 2. Last minute booking?
        if (timeBeforeDeparture < 24) {
            score -= 0.20;
        } else if (timeBeforeDeparture < 72) {
            score -= 0.10;
        }

        // 3. Is it a weekend?
        const highDemandDays = ['Friday', 'Saturday', 'Sunday'];
        if (highDemandDays.includes(dayOfTravel)) {
            score -= 0.15;
        }

        // 4. Add a bit of randomness to make it look real
        const noise = (Math.random() * 0.06) - 0.03;
        score += noise;

        const probability = Math.round(Math.max(0.1, Math.min(0.99, score)) * 100);

        return {
            success: true,
            probability,
            metadata: {
                model: "weighted-v1",
                features: ["distance", "urgency", "peak_day"]
            },
            recommendation: probability > 75
                ? "Looking good - book it."
                : probability > 50
                    ? "Medium demand, better book soon."
                    : "Highly unlikely to get a seat. Try another time."
        };
    }
}

module.exports = new BookingService();
