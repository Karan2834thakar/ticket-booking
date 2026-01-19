# How the Prediction Logic Works

This doc covers how we calculate the "Confirmation Probability" for bookings. 

### Core Idea
Since we're dealing with a single bus route, we don't need a heavy ML model yet. Instead, I've implemented a weighted scoring system that mimics how a logistic regression would act by looking at a few key variables.

### Variables that matter:
- **Urgency (35%):** If you're booking less than 24 hours before the bus leaves, availability is usually tight.
- **Route Distance (25%):** Longer trips (like the full AHM to BCT run) tend to fill up faster than short hops between intermediate stations.
- **Peak Days (30%):** Fridays through Sundays are the busiest. The model penalizes these days to reflect higher demand.
- **Random Variance (10%):** To keep things realistic, we add a small amount of "noise" to account for unpredictable cancellations.

### The "Training" Data
If this were a production system, we'd train this on actual booking logs. Here’s a sample of the kind of data we’d use to tune those weights:

| Availability | Day | Hours Out | Stations Traveresed | Outcome |
| :--- | :--- | :--- | :--- | :--- |
| 5 | Sat | 2 | 8 | No |
| 15 | Mon | 48 | 3 | Yes |
| 2 | Fri | 6 | 8 | No |
| 20 | Tue | 72 | 5 | Yes |

### Implementation Note
The logic lives in `BookingService.predictConfirmation()`. It's fast, predictable, and gives users a decent idea of their chances without needing a GPU to run.
