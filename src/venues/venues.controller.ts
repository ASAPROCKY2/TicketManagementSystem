// src/venue/venues.controller.ts
import { Request, Response } from "express";
import {
  createVenueService,
  getVenueByNameService,
  getVenuesService,
  getVenueByIdService,
  updateVenueService,
  deleteVenueService,
} from "./venues.service";

// Create venue
export const createVenueController = async (req: Request, res: Response) => {
  try {
    const { name, address, capacity, contactNumber } = req.body;

    // Check if venue already exists
    const existingVenue = await getVenueByNameService(name);
    if (existingVenue) {
      return res.status(409).json({ message: "Venue with this name already exists" });
    }

    const venueToCreate = {
      name,
      address,
      capacity,
      contactNumber,
    };

    await createVenueService(venueToCreate);

    return res.status(201).json({ message: "Venue created successfully" });
  } catch (err: any) {
    console.error("Error in createVenueController:", err);
    return res.status(500).json({ error: err.message });
  }
};

// Get all venues
export const getVenuesController = async (_req: Request, res: Response) => {
  try {
    const venues = await getVenuesService();
    return res.status(200).json({ data: venues });
  } catch (error: any) {
    console.error("Error in getVenuesController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// Get venue by ID
export const getVenueByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid venue ID" });

    const venue = await getVenueByIdService(id);
    if (!venue) return res.status(404).json({ message: "Venue not found" });

    return res.status(200).json({ data: venue });
  } catch (error: any) {
    console.error("Error in getVenueByIdController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// Update venue
export const updateVenueController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid venue ID" });

    const updates: any = { ...req.body };

    await updateVenueService(id, updates);
    return res.status(200).json({ message: "Venue updated successfully" });
  } catch (error: any) {
    console.error("Error in updateVenueController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// Delete venue
export const deleteVenueByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid venue ID" });

    await deleteVenueService(id);
    return res.status(200).json({ message: "Venue deleted successfully" });
  } catch (error: any) {
    console.error("Error in deleteVenueByIdController:", error);
    return res.status(500).json({ error: error.message });
  }
};
