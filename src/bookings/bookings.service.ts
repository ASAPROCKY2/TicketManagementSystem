// src/bookings/bookings.service.ts

import { eq, sql } from "drizzle-orm";
import db from "../Drizzle/db";
import { BookingsTable, TIBooking, TSBooking } from "../Drizzle/schema";

//  Create a new booking
export const createBookingService = async (booking: TIBooking) => {
  await db.insert(BookingsTable).values(booking);
  return "Booking created successfully";
};

//  Get booking by ID
export const getBookingByIdService = async (id: number) => {
  return await db.query.BookingsTable.findFirst({
    where: eq(BookingsTable.bookingID, id),
  });
};

//  Get all bookings
export const getBookingsService = async () => {
  return await db.query.BookingsTable.findMany();
};

//  Get all bookings for a specific user
export const getBookingsByUserService = async (userID: number) => {
  return await db.query.BookingsTable.findMany({
    where: eq(BookingsTable.userID, userID),
  });
};

//  Get all bookings for a specific event
export const getBookingsByEventService = async (eventID: number) => {
  return await db.query.BookingsTable.findMany({
    where: eq(BookingsTable.eventID, eventID),
  });
};

//  Update booking by ID
export const updateBookingService = async (
  id: number,
  updates: Partial<TIBooking>
) => {
  await db.update(BookingsTable).set(updates).where(eq(BookingsTable.bookingID, id));
  return "Booking updated successfully";
};

//  Delete booking by ID
export const deleteBookingService = async (id: number) => {
  await db.delete(BookingsTable).where(eq(BookingsTable.bookingID, id));
  return "Booking deleted successfully";
};
