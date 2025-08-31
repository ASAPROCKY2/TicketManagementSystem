// src/user/user.controller.ts
import { Request, Response } from "express";
import {
  createUserService,
  getUserByEmailService,
  verifyUserService,
  userLoginService,
  getUsersService,
  getUserByIdService,
  updateUserService,
  deleteUserService,
} from "./user.service";

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Create user
export const createUserController = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, password, contactPhone, address, role, imageUrl } = req.body;

    // Check if email is already taken
    const existingUser = await getUserByEmailService(email);
    if (existingUser) {
      return res.status(409).json({ message: "Email is already in use" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate a random verification code
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

    const userToCreate = {
      firstName,
      lastName,
      email,
      password: hashedPassword,
      isVerified: false,
      verificationCode,
      contactPhone,
      address,
      role,
      image_url: imageUrl || null,
    };

    await createUserService(userToCreate);

    return res.status(201).json({ message: "User created successfully. Verification required." });
  } catch (err: any) {
    console.error("Error in createUserController:", err);
    return res.status(500).json({ error: err.message });
  }
};

// Login user
export const userLoginController = async (req: Request, res: Response) => {
  try {
    const credentials = req.body;
    const existingUser = await userLoginService(credentials);

    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const match = await bcrypt.compare(credentials.password, existingUser.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const payload = {
      userID: existingUser.userID,
      firstName: existingUser.firstName,
      lastName: existingUser.lastName,
      email: existingUser.email,
      role: existingUser.role,
      contactPhone: existingUser.contactPhone,
      address: existingUser.address,
      image_url: existingUser.image_url || null,
    };

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET is not defined in environment variables.");
    }

    const token = jwt.sign(payload, secret, { expiresIn: "1h" });

    return res.status(200).json({ message: "Login successful", token, user: payload });
  } catch (error: any) {
    console.error("Error in userLoginController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// Verify user
export const verifyUserController = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    await verifyUserService(email);
    return res.status(200).json({ message: "User verified successfully" });
  } catch (error: any) {
    console.error("Error in verifyUserController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// Get all users
export const getUsersController = async (_req: Request, res: Response) => {
  try {
    const users = await getUsersService();
    return res.status(200).json({ data: users });
  } catch (error: any) {
    console.error("Error in getUsersController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// Get user by ID
export const getUserByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid user ID" });

    const user = await getUserByIdService(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    return res.status(200).json({ data: user });
  } catch (error: any) {
    console.error("Error in getUserByIdController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// Update user
export const updateUserController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid user ID" });

    const updates: any = { ...req.body };

    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 10);
    }

    if (updates.imageUrl) {
      updates.image_url = updates.imageUrl;
      delete updates.imageUrl;
    }

    await updateUserService(id, updates);
    return res.status(200).json({ message: "User updated successfully" });
  } catch (error: any) {
    console.error("Error in updateUserController:", error);
    return res.status(500).json({ error: error.message });
  }
};

// Delete user
export const deleteUserByIdController = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid user ID" });

    await deleteUserService(id);
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error: any) {
    console.error("Error in deleteUserByIdController:", error);
    return res.status(500).json({ error: error.message });
  }
};
