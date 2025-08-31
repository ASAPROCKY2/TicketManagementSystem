// src/events/events.service.ts

import { eq, sql } from "drizzle-orm";
import db from "../Drizzle/db";
import { EventsTable, TIEvent, TSEvent } from "../Drizzle/schema";

//  Create a new event
export const createEventService = async (event: TIEvent) => {
  await db.insert(EventsTable).values(event);
  return "Event created successfully";
};

//  Get event by title
export const getEventByTitleService = async (title: string) => {
  return await db.query.EventsTable.findFirst({
    where: sql`${EventsTable.title} = ${title}`,
  });
};

//  Get all events
export const getEventsService = async () => {
  return await db.query.EventsTable.findMany();
};

//  Get an event by ID
export const getEventByIdService = async (id: number) => {
  return await db.query.EventsTable.findFirst({
    where: eq(EventsTable.eventID, id),
  });
};

//  Update an event by ID
export const updateEventService = async (
  id: number,
  updates: Partial<TIEvent>
) => {
  await db.update(EventsTable).set(updates).where(eq(EventsTable.eventID, id));
  return "Event updated successfully";
};

// Delete an event by ID
export const deleteEventService = async (id: number) => {
  await db.delete(EventsTable).where(eq(EventsTable.eventID, id));
  return "Event deleted successfully";
};
