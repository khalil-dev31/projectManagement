import express from "express";
import UserController from "./user.controller.js";
import authenticateJwt, { authorizeRoles } from "../middlewares/middleware.js";
import validate from "../middlewares/validate.js";
import { generalLimiter, loginLimiter } from "../middlewares/rateLimiter.js";
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "./user.validation.js";

const router = express.Router();

router.post(
  "/register",
  generalLimiter,
  authenticateJwt,
  authorizeRoles("superAdmin"),
  validate(registerSchema),
  UserController.create,
);

router.post(
  "/login",
  loginLimiter,
  validate(loginSchema),
  UserController.login,
);

router.post(
  "/login",
  loginLimiter,
  validate(loginSchema),
  UserController.login,
);

router.post("/refresh", generalLimiter, UserController.refresh);

router.post("/logout", generalLimiter, authenticateJwt, UserController.logout);

router.post(
  "/employees/create",
  generalLimiter,
  authenticateJwt,
  authorizeRoles("organizationAdmin"),
  UserController.createEmployee,
);

router.get(
  "/employees",
  generalLimiter,
  authenticateJwt,
  authorizeRoles("organizationAdmin"),
  UserController.getEmployees,
);

router.put(
  "/employees/:id",
  generalLimiter,
  authenticateJwt,
  authorizeRoles("organizationAdmin"),
  UserController.updateEmployee,
);

router.post(
  "/forgot-password",
  generalLimiter,
  validate(forgotPasswordSchema),
  UserController.forgotPassword,
);

router.post(
  "/reset-password",
  generalLimiter,
  validate(resetPasswordSchema),
  UserController.resetPassword,
);

export default router;
