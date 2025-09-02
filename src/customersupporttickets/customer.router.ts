// src/customerSupportTickets/customersupporttickets.router.ts
import { Express } from "express";
import {
  createSupportTicketController,
  getSupportTicketsController,
  getSupportTicketByIdController,
  getSupportTicketsByUserController,
  updateSupportTicketController,
  deleteSupportTicketController,
} from "./customer.controller";

const CustomerSupportTicketsRoutes = (app: Express) => {
  //  Create a new support ticket
  app.route("/support-tickets").post(async (req, res, next) => {
    try {
      await createSupportTicketController(req, res);
    } catch (error) {
      next(error);
    }
  });

  //  Get all support tickets
  app.route("/support-tickets").get(async (req, res, next) => {
    try {
      await getSupportTicketsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  //  Get support ticket by ID
  app.route("/support-tickets/:id").get(async (req, res, next) => {
    try {
      await getSupportTicketByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  //  Get all support tickets for a specific user
  app.route("/users/:userID/support-tickets").get(async (req, res, next) => {
    try {
      await getSupportTicketsByUserController(req, res);
    } catch (error) {
      next(error);
    }
  });

  //  Update support ticket by ID
  app.route("/support-tickets/:id").put(async (req, res, next) => {
    try {
      await updateSupportTicketController(req, res);
    } catch (error) {
      next(error);
    }
  });

  //  Delete support ticket by ID
  app.route("/support-tickets/:id").delete(async (req, res, next) => {
    try {
      await deleteSupportTicketController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default CustomerSupportTicketsRoutes;
