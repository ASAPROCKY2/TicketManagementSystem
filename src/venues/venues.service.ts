// src/venue/venues.service.ts

import { eq, sql } from "drizzle-orm";
import db from "../Drizzle/db";
import { VenuesTable, TIVenue, TSVenue } from "../Drizzle/schema";

//  Create a new venue
export const createVenueService = async (venue: TIVenue) => {
  await db.insert(VenuesTable).values(venue);
  return "Venue created successfully";
};

//  Get venue by name
export const getVenueByNameService = async (name: string) => {
  return await db.query.VenuesTable.findFirst({
    where: sql`${VenuesTable.name} = ${name}`,
  });
};

//  Get all venues
export const getVenuesService = async () => {
  return await db.query.VenuesTable.findMany();
};

//  Get a venue by ID
export const getVenueByIdService = async (id: number) => {
  return await db.query.VenuesTable.findFirst({
    where: eq(VenuesTable.venueID, id),
  });
};

//  Update a venue by ID
export const updateVenueService = async (
  id: number,
  updates: Partial<TIVenue>
) => {
  await db
    .update(VenuesTable)
    .set(updates)
    .where(eq(VenuesTable.venueID, id));

  return "Venue updated successfully";
};

//  Delete a venue by ID
export const deleteVenueService = async (id: number) => {
  await db.delete(VenuesTable).where(eq(VenuesTable.venueID, id));
  return "Venue deleted successfully";
};
