// src/customerSupportTickets/customerSupportTickets.service.ts

import { eq } from "drizzle-orm";
import db from "../Drizzle/db";
import {
  CustomerSupportTicketsTable,
  TISupportTicket,
} from "../Drizzle/schema";

//  Create a new support ticket
export const createSupportTicketService = async (ticket: TISupportTicket) => {
  await db.insert(CustomerSupportTicketsTable).values(ticket);
  return "Support ticket created successfully";
};

//  Get support ticket by ID
export const getSupportTicketByIdService = async (id: number) => {
  return await db.query.CustomerSupportTicketsTable.findFirst({
    where: eq(CustomerSupportTicketsTable.ticketID, id),
  });
};

//  Get all support tickets
export const getSupportTicketsService = async () => {
  return await db.query.CustomerSupportTicketsTable.findMany();
};

//  Get all support tickets for a specific user
export const getSupportTicketsByUserService = async (userID: number) => {
  return await db.query.CustomerSupportTicketsTable.findMany({
    where: eq(CustomerSupportTicketsTable.userID, userID),
  });
};

//  Update support ticket by ID
export const updateSupportTicketService = async (
  id: number,
  updates: Partial<TISupportTicket>
) => {
  await db
    .update(CustomerSupportTicketsTable)
    .set(updates)
    .where(eq(CustomerSupportTicketsTable.ticketID, id));

  return "Support ticket updated successfully";
};

//  Delete support ticket by ID
export const deleteSupportTicketService = async (id: number) => {
  await db
    .delete(CustomerSupportTicketsTable)
    .where(eq(CustomerSupportTicketsTable.ticketID, id));
  return "Support ticket deleted successfully";
};
