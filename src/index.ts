// src/index.ts

import express from "express";
import UserRoutes from "./user/user.router"; 
import VenueRoutes from "./venues/venues.router";   
import EventRoutes from "./events/events.router";   //  Import events router

const app = express();
app.use(express.json()); // used to parse JSON bodies

// Root route
app.get("/", (req, res) => {
  res.send("🎟️ Event Ticketing API is live");
});

//  Register user routes
UserRoutes(app);

//  Register venue routes 
VenueRoutes(app);

//  Register event routes 
EventRoutes(app);

app.listen(8081, () => {
  console.log("🚀 Server is running on http://localhost:8081");
});
