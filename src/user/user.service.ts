// src/user/user.service.ts

import { eq, sql } from "drizzle-orm";
import db from "../Drizzle/db";
import { UsersTable, TIUser, TSUser } from "../Drizzle/schema";

//  Create a new user
export const createUserService = async (user: TIUser) => {
  await db.insert(UsersTable).values(user);
  return "User created successfully";
};

//  Get user by email
export const getUserByEmailService = async (email: string) => {
  return await db.query.UsersTable.findFirst({
    where: sql`${UsersTable.email} = ${email}`,
  });
};

//  Verify a user
export const verifyUserService = async (email: string) => {
  await db
    .update(UsersTable)
    .set({ isVerified: true, verificationCode: null })
    .where(sql`${UsersTable.email} = ${email}`);
};

//  Login a user
export const userLoginService = async (user: TSUser) => {
  const { email } = user;

  const userExist = await db.query.UsersTable.findFirst({
    columns: {
      userID: true,
      firstName: true,
      lastName: true,
      email: true,
      password: true,
      contactPhone: true,
      address: true,
      role: true,
      image_url: true,
    },
    where: sql`${UsersTable.email} = ${email}`,
  });

  if (!userExist) {
    throw new Error("User not found");
  }

  return userExist;
};

//  Get all users
export const getUsersService = async () => {
  return await db.query.UsersTable.findMany();
};

//  Get a user by ID
export const getUserByIdService = async (id: number) => {
  return await db.query.UsersTable.findFirst({
    where: eq(UsersTable.userID, id),
  });
};

//  Update a user by ID
export const updateUserService = async (
  id: number,
  updates: Partial<TIUser>
) => {
  const allowedUpdates = { ...updates, updatedAt: new Date() };

  await db
    .update(UsersTable)
    .set(allowedUpdates)
    .where(eq(UsersTable.userID, id));

  return "User updated successfully";
};

//  Delete a user by ID
export const deleteUserService = async (id: number) => {
  await db.delete(UsersTable).where(eq(UsersTable.userID, id));
  return "User deleted successfully";
};
