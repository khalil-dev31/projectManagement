
import express from "express";
import TaskController from "./task.controller.js";
import authenticateJwt, { authorizeRoles } from "../middlewares/middleware.js";
import validate from "../middlewares/validate.js";
import {
  createTaskSchema,
  updateTaskSchema,
} from "./task.validation.js";

const router = express.Router();

router.post(
  "/create",
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager"),
  validate(createTaskSchema),
  TaskController.create,
);

router.get(
  "/",
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager", "employee"),
  TaskController.getAll,
);

router.put(
  "/:id",
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager"),
  validate(updateTaskSchema),
  TaskController.update,
);

router.put(
  "/:id",
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager"),
  TaskController.update,
);

router.delete(
  "/:id",
  authenticateJwt,
  authorizeRoles("organizationAdmin"),
  TaskController.softDelete,
);

router.post(
  "/:id/comments",
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager", "employee"),
  TaskController.addComment,
);

router.get(
  "/:id/comments",
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager", "employee"),
  TaskController.getComments,
);

router.get(
  "/:id/activities",
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager", "employee"),
  TaskController.getActivities,
);


export default router;
