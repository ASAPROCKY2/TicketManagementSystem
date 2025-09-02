// src/payments/payments.controller.ts

import { Request, Response } from "express";
import {
  createPaymentService,
  getPaymentByIdService,
  getPaymentsService,
  getPaymentsByUserService,
  getPaymentsByBookingService,
  updatePaymentService,
  deletePaymentService,
} from "./payments.service";

//  Create a new payment
export const createPaymentController = async (req: Request, res: Response) => {
  try {
    const message = await createPaymentService(req.body);
    res.status(201).json({ message });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

//  Get payment by ID
export const getPaymentByIdController = async (req: Request, res: Response) => {
  try {
    const payment = await getPaymentByIdService(Number(req.params.id));
    if (!payment) {
      return res.status(404).json({ error: "Payment not found" });
    }
    res.json(payment);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

//  Get all payments
export const getPaymentsController = async (req: Request, res: Response) => {
  try {
    const payments = await getPaymentsService();
    res.json(payments);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

//  Get all payments for a specific user
export const getPaymentsByUserController = async (req: Request, res: Response) => {
  try {
    const payments = await getPaymentsByUserService(Number(req.params.userID));
    res.json(payments);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

//  Get all payments for a specific booking
export const getPaymentsByBookingController = async (req: Request, res: Response) => {
  try {
    const payments = await getPaymentsByBookingService(Number(req.params.bookingID));
    res.json(payments);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

//  Update payment by ID
export const updatePaymentController = async (req: Request, res: Response) => {
  try {
    const message = await updatePaymentService(Number(req.params.id), req.body);
    res.json({ message });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

//  Delete payment by ID
export const deletePaymentController = async (req: Request, res: Response) => {
  try {
    const message = await deletePaymentService(Number(req.params.id));
    res.json({ message });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
