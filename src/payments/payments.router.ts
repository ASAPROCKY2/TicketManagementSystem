// src/payments/payments.router.ts
import { Express } from "express";
import {
  createPaymentController,
  getPaymentByIdController,
  getPaymentsController,
  getPaymentsByUserController,
  getPaymentsByBookingController,
  updatePaymentController,
  deletePaymentController,
} from "./payments.controller";

const PaymentRoutes = (app: Express) => {
  // Create a new payment
  app.route("/payments").post(async (req, res, next) => {
    try {
      await createPaymentController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get all payments
  app.route("/payments").get(async (req, res, next) => {
    try {
      await getPaymentsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get payment by ID
  app.route("/payments/:id").get(async (req, res, next) => {
    try {
      await getPaymentByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get all payments for a specific user
  app.route("/payments/user/:userID").get(async (req, res, next) => {
    try {
      await getPaymentsByUserController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get all payments for a specific booking
  app.route("/payments/booking/:bookingID").get(async (req, res, next) => {
    try {
      await getPaymentsByBookingController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Update payment by ID
  app.route("/payments/:id").put(async (req, res, next) => {
    try {
      await updatePaymentController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Delete payment by ID
  app.route("/payments/:id").delete(async (req, res, next) => {
    try {
      await deletePaymentController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default PaymentRoutes;
 