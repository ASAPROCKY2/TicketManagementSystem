// src/events/events.router.ts
import { Express } from "express";
import {
  createEventController,
  getEventsController,
  getEventByIdController,
  updateEventController,
  deleteEventByIdController,
} from "./events.controller";

const EventRoutes = (app: Express) => {
  //  Create a new event
  app.route("/events").post(async (req, res, next) => {
    try {
      await createEventController(req, res);
    } catch (error) {
      next(error);
    }
  });

  //  Get all events
  app.route("/events").get(async (req, res, next) => {
    try {
      await getEventsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  //  Get event by ID
  app.route("/events/:id").get(async (req, res, next) => {
    try {
      await getEventByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  //  Update event by ID
  app.route("/events/:id").put(async (req, res, next) => {
    try {
      await updateEventController(req, res);
    } catch (error) {
      next(error);
    }
  });

  //  Delete event by ID
  app.route("/events/:id").delete(async (req, res, next) => {
    try {
      await deleteEventByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default EventRoutes;
