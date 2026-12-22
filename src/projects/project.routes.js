
import express from "express";
import ProjectController from "./project.controller.js";
import authenticateJwt, { authorizeRoles } from "../middlewares/middleware.js";

const router = express.Router();

router.post(
  "/create",
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager"),
  ProjectController.create,
);

router.get(
  "/",
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager", "employee"),
  ProjectController.getAll,
);

router.get(
  "/:id",
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager", "employee"),
  ProjectController.getOne,
);

router.put(
  "/:id",
  authenticateJwt,
  authorizeRoles("organizationAdmin", "manager"),
  ProjectController.update,
);

router.delete(
  "/:id",
  authenticateJwt,
  authorizeRoles("organizationAdmin"),
  ProjectController.softDelete,
);

export default router;
