// src/venue/venues.router.ts
import { Express } from "express";
import {
  createVenueController,
  getVenuesController,
  getVenueByIdController,
  updateVenueController,
  deleteVenueByIdController,
} from "./venues.controller";

const VenueRoutes = (app: Express) => {
  // Create a new venue
  app.route("/venues").post(async (req, res, next) => {
    try {
      await createVenueController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get all venues
  app.route("/venues").get(async (req, res, next) => {
    try {
      await getVenuesController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get venue by ID
  app.route("/venues/:id").get(async (req, res, next) => {
    try {
      await getVenueByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Update venue by ID
  app.route("/venues/:id").put(async (req, res, next) => {
    try {
      await updateVenueController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Delete venue by ID
  app.route("/venues/:id").delete(async (req, res, next) => {
    try {
      await deleteVenueByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default VenueRoutes;
