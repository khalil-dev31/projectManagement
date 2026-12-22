import express from "express";
import OrganizationController from "./organization.controller.js";
import authenticateJwt, { authorizeRoles } from "../middlewares/middleware.js";

const router = express.Router();
router.post(
  "/create",
  authenticateJwt,
  authorizeRoles("superAdmin"),
  OrganizationController.create,
);

router.get(
  "/",
  authenticateJwt,
  authorizeRoles("superAdmin"),
  OrganizationController.getAll,
);

router.get(
  "/:id",
  authenticateJwt,
  authorizeRoles("superAdmin", "organizationAdmin"),
  OrganizationController.getOne,
);

router.put(
  "/:id",
  authenticateJwt,
  authorizeRoles("superAdmin", "organizationAdmin"),
  OrganizationController.update,
);

router.delete(
  "/:id",
  authenticateJwt,
  authorizeRoles("superAdmin"),
  OrganizationController.softDelete,
);
export default router;
