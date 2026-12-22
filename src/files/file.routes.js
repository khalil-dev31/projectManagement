
import express from "express";
import FileController from "./file.controller.js";
import upload from "../middlewares/upload.js";
import authenticateJwt, {
  authorizeRoles,
} from "../middlewares/middleware.js";
import { generalLimiter } from "../middlewares/rateLimiter.js";

const router = express.Router();

router.post(
  "/upload",
  generalLimiter,
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager", "employee"),
  upload.single("file"),
  FileController.upload,
);

router.get(
  "/",
  generalLimiter,
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager", "employee"),
  FileController.getAll,
);

router.get(
  "/:id/download",
  generalLimiter,
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager", "employee"),
  FileController.download,
);

router.delete(
  "/:id",
  generalLimiter,
  authenticateJwt,
  authorizeRoles("organizationAdmin"),
  FileController.delete,
);

export default router;
