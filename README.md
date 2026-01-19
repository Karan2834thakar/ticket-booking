# Sleeper Bus Booking System (Ahmedabad ⇌ Mumbai)

This is a backend implementation for a single-route sleeper bus booking system. It handles seat selection, meal preferences, and includes a basic prediction model to estimate if a booking will get confirmed.

## � What's inside?
- **Seat Management**: Handles 30 sleeper berths (Upper/Lower) with segment-based availability.
- **Route Logic**: Curated list of stops between Ahmedabad and Mumbai.
- **Meal Booking**: Seamlessly add meals during checkout.
- **Confirmation Predictor**: A lightweight model to calculate seat confirmation odds.
- **RESTful API**: Clean endpoints for everything from listing seats to managing history.

## 📍 Route & Stations
1. Ahmedabad (Source)
2. Nadiad
3. Anand
4. Vadodara
5. Bharuch
6. Surat
7. Vapi
8. Borivali
9. Mumbai (Destination)

## 🧪 Test Cases

### A. Functional Test Cases
-   **Seat Availability:** Verify `/api/seats` returns `isAvailable: false` for seats already booked between overlapping stations.
-   **Booking Confirmation:** POST `/api/book` returns 201 with a unique Booking ID.
-   **Meal Management:** PATCH `/api/booking/:id/meal` updates the meal selection correctly.
-   **Cancellation:** DELETE `/api/booking/:id` updates status to `CANCELLED`.

### B. Edge Cases
-   **Double Booking:** Attempting to book a seat that is already reserved for the same segment should return a 400 error.
-   **Invalid Station Sequence:** Booking from Mumbai to Ahmedabad (Wrong Direction) should be blocked.
-   **Last Seat:** Booking the 30th seat should correctly update availability to 0.
-   **Invalid Meal:** Selecting a non-existent meal ID.

### C. UI/UX Validation (Simulated)
-   **Seat Selection:** UI should differentiate between Upper/Lower berths.
-   **Error Visibility:** API returns descriptive error messages (e.g., "Seat already booked").
-   **Confirmation Feedback:** Booking response includes total amount including meal prices.

## 🎨 UI/UX Prototype
You can view the interactive prototype design here:
👉 **[Whimsical Prototype Link (Mock)](https://whimsical.com/sleeper-bus-booking-flow-mock-link)**

*Note: The prototype includes Seat Selection, Meal Choice, and Confirmation Screens.*

## 📂 Project Structure
```text
/src
  /controllers - Request handlers
  /services    - Business logic & AI Mock
  /routes      - API Endpoint definitions
  /data        - Mock data (Stations, Seats, Meals)
  /app.js      - Express configuration
  /server.js   - Entry point
README.md
PREDICTION_APPROACH.md
package.json
```

## 🚥 API Endpoints

### 1. List Stations
`GET /api/stations`

### 2. List Seats (with availability)
`GET /api/seats?from=AHM&to=BCT`

### 3. Book Seat
`POST /api/book`
```json
{
  "seatId": "S5",
  "fromStation": "AHM",
  "toStation": "BCT",
  "passengerName": "John Doe",
  "mealId": "M1"
}
```

### 4. Booking History
`GET /api/history`

### 5. Prediction
`POST /api/predict`
```json
{
  "fromStation": "AHM",
  "toStation": "SUR",
  "dayOfTravel": "Saturday",
  "timeBeforeDeparture": 12
}
```

## 🏃 Getting Started
1. `npm install`
2. `npm start`
3. Server kicks off at `http://localhost:3000`.

## 🧪 Testing it out
I've included a test script that walks through a typical booking flow (search -> book -> predict):
```bash
node src/utils/test_api.js
```

---
*Assignment Submission for AI/ML Software Engineer Evaluation.*
