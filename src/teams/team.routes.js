import express from "express";
import TeamController from "./team.controller.js";
import authenticateJwt, { authorizeRoles } from "../middlewares/middleware.js";

const router = express.Router();

router.post(
  "/create",
  authenticateJwt,
  authorizeRoles("superAdmin", "organizationAdmin"),
  TeamController.create,
);

router.get(
  "/",
  authenticateJwt,
  authorizeRoles("superAdmin", "organizationAdmin", "manager"),
  TeamController.getAll,
);

router.get(
  "/:id",
  authenticateJwt,
  authorizeRoles("superAdmin", "organizationAdmin", "manager"),
  TeamController.getOne,
);

router.put(
  "/:id",
  authenticateJwt,
  authorizeRoles("organizationAdmin"),
  TeamController.update,
);

router.delete(
  "/:id",
  authenticateJwt,
  authorizeRoles("organizationAdmin"),
  TeamController.softDelete,
);


export default router;
