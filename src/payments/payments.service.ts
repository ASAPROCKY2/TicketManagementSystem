// src/payments/payments.service.ts

import { eq } from "drizzle-orm";
import db from "../Drizzle/db";
import { PaymentsTable, TIPayment } from "../Drizzle/schema";

//  Create a new payment
export const createPaymentService = async (payment: TIPayment) => {
  await db.insert(PaymentsTable).values(payment);
  return "Payment created successfully";
};

//  Get payment by ID
export const getPaymentByIdService = async (id: number) => {
  return await db.query.PaymentsTable.findFirst({
    where: eq(PaymentsTable.paymentID, id),
  });
};

//  Get all payments
export const getPaymentsService = async () => {
  return await db.query.PaymentsTable.findMany();
};

//  Get all payments for a specific user
export const getPaymentsByUserService = async (userID: number) => {
  return await db.query.PaymentsTable.findMany({
    where: eq(PaymentsTable.userID, userID),
  });
};

//  Get all payments for a specific booking
export const getPaymentsByBookingService = async (bookingID: number) => {
  return await db.query.PaymentsTable.findMany({
    where: eq(PaymentsTable.bookingID, bookingID),
  });
};

//  Update payment by ID
export const updatePaymentService = async (
  id: number,
  updates: Partial<TIPayment>
) => {
  await db
    .update(PaymentsTable)
    .set(updates)
    .where(eq(PaymentsTable.paymentID, id));

  return "Payment updated successfully";
};

//  Delete payment by ID
export const deletePaymentService = async (id: number) => {
  await db.delete(PaymentsTable).where(eq(PaymentsTable.paymentID, id));
  return "Payment deleted successfully";
};
