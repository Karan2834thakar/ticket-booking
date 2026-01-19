// Mock Data for the Sleeper Bus System

const STATIONS = [
  { id: 'AHM', name: 'Ahmedabad', sequence: 1 },
  { id: 'NDD', name: 'Nadiad', sequence: 2 },
  { id: 'AND', name: 'Anand', sequence: 3 },
  { id: 'VAD', name: 'Vadodara', sequence: 4 },
  { id: 'BRC', name: 'Bharuch', sequence: 5 },
  { id: 'SUR', name: 'Surat', sequence: 6 },
  { id: 'VPI', name: 'Vapi', sequence: 7 },
  { id: 'BVL', name: 'Borivali', sequence: 8 },
  { id: 'BCT', name: 'Mumbai', sequence: 9 }
];

const MEALS = [
  { id: 'M1', name: 'Standard Veg Thali', price: 150 },
  { id: 'M2', name: 'Premium Veg Thali', price: 250 },
  { id: 'M3', name: 'Egg Biryani Combo', price: 200 },
  { id: 'M4', name: 'Chicken Dum Biryani', price: 300 },
  { id: 'M5', name: 'Snacks & Beverage Kit', price: 100 }
];

// Initialize 30 Sleeper Berths
const generateSeats = () => {
  const seats = [];
  for (let i = 1; i <= 30; i++) {
    seats.push({
      id: `S${i}`,
      number: i,
      type: i <= 15 ? 'Lower' : 'Upper',
      berth: i % 3 === 0 ? 'Window' : 'Aisle',
      basePrice: 1200
    });
  }
  return seats;
};

const SEATS = generateSeats();

module.exports = {
  STATIONS,
  MEALS,
  SEATS
};
