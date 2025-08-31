// src/events/events.controller.ts
import { Request, Response } from "express";
import {
  createEventService,
  getEventByTitleService,
  getEventsService,
  getEventByIdService,
  updateEventService,
  deleteEventService,
} from "./events.service";

// ✅ Create event
export const createEventController = async (req: Request, res: Response) => {
  try {
    const {
      title,
      description,
      date,
      time,
      endTime,
      venueID,
      ticketPrice,
      totalTickets,
      image_url,   // optional
      category,    // optional
      isActive,    // optional
    } = req.body;

    // Check if event already exists by title
    const existingEvent = await getEventByTitleService(title);
    if (existingEvent) {
      return res.status(409).json({ message: "Event with this title already exists" });
    }

    // ✅ Proper date handling
    const eventDate = date ? new Date(date) : null;
    const startDateTime = date && time ? new Date(`${date}T${time}`) : null;
    const endDateTime = date && endTime ? new Date(`${date}T${endTime}`) : null;

    const eventToCreate = {
      title: String(title),
      description: description ?? null,
      eventDate,
      startTime: startDateTime,
      endTime: endDateTime,
      ticketPrice: ticketPrice ? String(ticketPrice) : null,
      totalTickets: totalTickets ? Number(totalTickets) : null,
      venueID: venueID ? Number(venueID) : null,

      // ✅ optional fields
      ...(image_url && { image_url: String(image_url) }),
      ...(category && { category: String(category) }),
      ...(typeof isActive !== "undefined" && { isActive: Boolean(isActive) }),
    };

    await createEventService(eventToCreate);

    return res.status(201).json({ message: "Event created successfully" });
  } catch (err: any) {
    console.error("Error in createEventController:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ Get all events
export const getEventsController = async (_req: Request, res: Response) => {
  try {
    const events = await getEventsService();
    return res.status(200).json({ data: events });
  } catch (error: any) {
    console.error("Error in getEventsController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// ✅ Get event by ID
export const getEventByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid event ID" });

    const event = await getEventByIdService(id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    return res.status(200).json({ data: event });
  } catch (error: any) {
    console.error("Error in getEventByIdController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// ✅ Update event
export const updateEventController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid event ID" });

    const {
      title,
      description,
      date,
      time,
      endTime,
      venueID,
      ticketPrice,
      totalTickets,
      image_url,
      category,
      isActive,
    } = req.body;

    const updates: any = {
      ...(title && { title: String(title) }),
      ...(description && { description }),
      ...(date && { eventDate: new Date(date) }),
      ...(date && time && { startTime: new Date(`${date}T${time}`) }),
      ...(date && endTime && { endTime: new Date(`${date}T${endTime}`) }),
      ...(ticketPrice && { ticketPrice: String(ticketPrice) }),
      ...(totalTickets && { totalTickets: Number(totalTickets) }),
      ...(venueID && { venueID: Number(venueID) }),

      // ✅ optional fields
      ...(image_url && { image_url: String(image_url) }),
      ...(category && { category: String(category) }),
      ...(typeof isActive !== "undefined" && { isActive: Boolean(isActive) }),
    };

    await updateEventService(id, updates);
    return res.status(200).json({ message: "Event updated successfully" });
  } catch (error: any) {
    console.error("Error in updateEventController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// ✅ Delete event
export const deleteEventByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid event ID" });

    await deleteEventService(id);
    return res.status(200).json({ message: "Event deleted successfully" });
  } catch (error: any) {
    console.error("Error in deleteEventByIdController:", error);
    return res.status(500).json({ error: error.message });
  }
};
