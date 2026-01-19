const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`
  🚌 Sleeper Bus Booking System
  📍 Ahmedabad -> Mumbai
  🚀 Server running on http://localhost:${PORT}
  `);
});
