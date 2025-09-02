// src/bookings/bookings.controller.ts
import { Request, Response } from "express";
import {
  createBookingService,
  getBookingByIdService,
  getBookingsService,
  getBookingsByUserService,
  getBookingsByEventService,
  updateBookingService,
  deleteBookingService,
} from "./bookings.service";

// ✅ Create booking
export const createBookingController = async (req: Request, res: Response) => {
  try {
    const { userID, eventID, numberOfTickets, totalAmount, bookingDate } = req.body;

    if (!userID || !eventID || !numberOfTickets || !totalAmount) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const bookingToCreate = {
      userID: Number(userID),
      eventID: Number(eventID),
      numberOfTickets: Number(numberOfTickets),
      totalAmount: String(totalAmount),
      bookingDate: bookingDate ? new Date(bookingDate) : new Date(),
    };

    await createBookingService(bookingToCreate);

    return res.status(201).json({ message: "Booking created successfully" });
  } catch (err: any) {
    console.error("Error in createBookingController:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ Get all bookings
export const getBookingsController = async (_req: Request, res: Response) => {
  try {
    const bookings = await getBookingsService();
    return res.status(200).json({ data: bookings });
  } catch (error: any) {
    console.error("Error in getBookingsController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// ✅ Get booking by ID
export const getBookingByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid booking ID" });

    const booking = await getBookingByIdService(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    return res.status(200).json({ data: booking });
  } catch (error: any) {
    console.error("Error in getBookingByIdController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// ✅ Get bookings by user
export const getBookingsByUserController = async (req: Request, res: Response) => {
  try {
    const userID = parseInt(req.params.userID);
    if (isNaN(userID)) return res.status(400).json({ message: "Invalid user ID" });

    const bookings = await getBookingsByUserService(userID);
    return res.status(200).json({ data: bookings });
  } catch (error: any) {
    console.error("Error in getBookingsByUserController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// ✅ Get bookings by event
export const getBookingsByEventController = async (req: Request, res: Response) => {
  try {
    const eventID = parseInt(req.params.eventID);
    if (isNaN(eventID)) return res.status(400).json({ message: "Invalid event ID" });

    const bookings = await getBookingsByEventService(eventID);
    return res.status(200).json({ data: bookings });
  } catch (error: any) {
    console.error("Error in getBookingsByEventController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// ✅ Update booking
export const updateBookingController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid booking ID" });

    const { userID, eventID, numberOfTickets, totalAmount, bookingDate } = req.body;

    const updates: any = {
      ...(userID && { userID: Number(userID) }),
      ...(eventID && { eventID: Number(eventID) }),
      ...(numberOfTickets && { numberOfTickets: Number(numberOfTickets) }),
      ...(totalAmount && { totalAmount: String(totalAmount) }),
      ...(bookingDate && { bookingDate: new Date(bookingDate) }),
    };

    await updateBookingService(id, updates);
    return res.status(200).json({ message: "Booking updated successfully" });
  } catch (error: any) {
    console.error("Error in updateBookingController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// ✅ Delete booking
export const deleteBookingByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid booking ID" });

    await deleteBookingService(id);
    return res.status(200).json({ message: "Booking deleted successfully" });
  } catch (error: any) {
    console.error("Error in deleteBookingByIdController:", error);
    return res.status(500).json({ error: error.message });
  }
};
