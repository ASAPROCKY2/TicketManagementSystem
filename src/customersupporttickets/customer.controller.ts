// src/customerSupportTickets/customerSupportTickets.controller.ts

import { Request, Response } from "express";
import {
  createSupportTicketService,
  getSupportTicketByIdService,
  getSupportTicketsService,
  getSupportTicketsByUserService,
  updateSupportTicketService,
  deleteSupportTicketService,
} from "./customer.service";

// Create a new support ticket
export const createSupportTicketController = async (req: Request, res: Response) => {
  try {
    const result = await createSupportTicketService(req.body);
    res.status(201).json({ message: result });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to create support ticket" });
  }
};

// Get support ticket by ID
export const getSupportTicketByIdController = async (req: Request, res: Response) => {
  try {
    const ticket = await getSupportTicketByIdService(Number(req.params.id));
    if (!ticket) {
      return res.status(404).json({ error: "Support ticket not found" });
    }
    res.json(ticket);
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to fetch support ticket" });
  }
};

// Get all support tickets
export const getSupportTicketsController = async (_req: Request, res: Response) => {
  try {
    const tickets = await getSupportTicketsService();
    res.json(tickets);
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to fetch support tickets" });
  }
};

// Get all support tickets for a specific user
export const getSupportTicketsByUserController = async (req: Request, res: Response) => {
  try {
    const tickets = await getSupportTicketsByUserService(Number(req.params.userID));
    res.json(tickets);
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to fetch user support tickets" });
  }
};

// Update support ticket by ID
export const updateSupportTicketController = async (req: Request, res: Response) => {
  try {
    const result = await updateSupportTicketService(Number(req.params.id), req.body);
    res.json({ message: result });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to update support ticket" });
  }
};

// Delete support ticket by ID
export const deleteSupportTicketController = async (req: Request, res: Response) => {
  try {
    const result = await deleteSupportTicketService(Number(req.params.id));
    res.json({ message: result });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to delete support ticket" });
  }
};
