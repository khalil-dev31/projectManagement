import OrganizationService from "./organization.service.js";

export default class OrganizationController {
  // Create
  static async create(req, res) {
    try {
      const body = req.body;

      const newOrganization = await OrganizationService.create({
        name: body.name,
        email: body.email,
        description: body.description,
      });

      res.status(201).json({ newOrganization });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // Get one
  static async getOne(req, res) {
    try {
      const organizationId = req.params.id;

      const organization = await OrganizationService.findById(
        organizationId,
        req.user,
      );

      if (!organization) {
        return res.status(404).json({ message: "Organization not found" });
      }

      res.status(200).json({ organization });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // GetAll
  static async getAll(req, res) {
    try {
      const allOrganizations = await OrganizationService.getAll();

      res.status(200).json({ allOrganizations });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // Update
  static async update(req, res) {
    try {
      const organizationId = req.params.id;
      const body = req.body;

      const updatedOrganization = await OrganizationService.update(
        organizationId,
        {
          name: body.name,
          email: body.email,
          description: body.description,
        },
        req.user,
      );

      if (!updatedOrganization) {
        return res.status(404).json({ message: "Organization not found" });
      }

      res.status(200).json({ updatedOrganization });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // Soft delete
  static async softDelete(req, res) {
    try {
      const organizationId = req.params.id;

      const organization = await OrganizationService.softDelete(
        organizationId,
        req.user,
      );

      if (!organization) {
        return res.status(404).json({ message: "Organization not found" });
      }

      res.status(200).json({
        message: "Organization deleted successfully",
        organization,
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}
