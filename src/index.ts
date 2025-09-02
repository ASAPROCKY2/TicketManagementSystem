// src/index.ts

import express from "express";
import UserRoutes from "./user/user.router"; 
import VenueRoutes from "./venues/venues.router";   
import EventRoutes from "./events/events.router";   // Import events router
import BookingRoutes from "./bookings/bookings.router"; // Import bookings router
import PaymentRoutes from "./payments/payments.router"; // Import payments router
import CustomerSupportTicketsRoutes from "./customersupporttickets/customer.router"; // Import support tickets router

const app = express();
app.use(express.json()); // used to parse JSON bodies

// Root route
app.get("/", (req, res) => {
  res.send("🎟️ Event Ticketing API is live");
});

// Register user routes
UserRoutes(app);

// Register venue routes 
VenueRoutes(app);

// Register event routes 
EventRoutes(app);

// Register booking routes
BookingRoutes(app);

// Register payment routes
PaymentRoutes(app);

// Register customer support tickets routes
CustomerSupportTicketsRoutes(app);

app.listen(8081, () => {
  console.log("🚀 Server is running on http://localhost:8081");
});
