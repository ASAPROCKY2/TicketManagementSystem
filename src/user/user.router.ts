// src/user/user.router.ts
import { Express } from "express";
import {
  createUserController,
  userLoginController,
  verifyUserController,
  getUsersController,
  getUserByIdController,
  updateUserController,
  deleteUserByIdController,
} from "./user.controller";

const UserRoutes = (app: Express) => {
  // Register a new user
  app.route("/auth/register").post(async (req, res, next) => {
    try {
      await createUserController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Login
  app.route("/auth/login").post(async (req, res, next) => {
    try {
      await userLoginController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Verify user
  app.route("/auth/verify").post(async (req, res, next) => {
    try {
      await verifyUserController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get all users
  app.route("/users").get(async (req, res, next) => {
    try {
      await getUsersController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get user by ID
  app.route("/users/:id").get(async (req, res, next) => {
    try {
      await getUserByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Update user by ID
  app.route("/users/:id").put(async (req, res, next) => {
    try {
      await updateUserController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Delete user by ID
  app.route("/users/:id").delete(async (req, res, next) => {
    try {
      await deleteUserByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default UserRoutes;
