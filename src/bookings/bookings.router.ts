// src/bookings/bookings.router.ts
import { Express } from "express";
import {
  createBookingController,
  getBookingsController,
  getBookingByIdController,
  updateBookingController,
  deleteBookingByIdController,
} from "./bookings.controller";

const BookingRoutes = (app: Express) => {
  //  Create a new booking
  app.route("/bookings").post(async (req, res, next) => {
    try {
      await createBookingController(req, res);
    } catch (error) {
      next(error);
    }
  });

  //  Get all bookings
  app.route("/bookings").get(async (req, res, next) => {
    try {
      await getBookingsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  //  Get booking by ID
  app.route("/bookings/:id").get(async (req, res, next) => {
    try {
      await getBookingByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  //  Update booking by ID
  app.route("/bookings/:id").put(async (req, res, next) => {
    try {
      await updateBookingController(req, res);
    } catch (error) {
      next(error);
    }
  });

  //  Delete booking by ID
  app.route("/bookings/:id").delete(async (req, res, next) => {
    try {
      await deleteBookingByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default BookingRoutes;
