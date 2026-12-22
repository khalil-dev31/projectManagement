import organizationModel from "./organization.model.js";

export class OrganizationService {
  // Create
  static async create(params) {
    const { name, email, description } = params;

    const existingOrganization = await organizationModel.findOne({
      email,
      deletedAt: null,
    });

    if (existingOrganization) {
      throw new Error("Organization already exists");
    }

    const newOrganization = await new organizationModel({
      name,
      email,
      description,
    }).save();

    return newOrganization;
  }

  // Find organization by ID
  static async findById(organizationId, user) {
    const query = {
      _id: organizationId,
      deletedAt: null,
    };

    if (user.role !== "superAdmin") {
      query._id = user.organization;
    }

    const organization = await organizationModel.findOne(query);

    return organization;
  }

  // Get all organizations
  static async getAll() {
    const organizations = await organizationModel.find({
      deletedAt: null,
    });

    return organizations;
  }

  // Update organization
  static async update(organizationId, params, user) {
    const query = {
      _id: organizationId,
      deletedAt: null,
    };

    if (user.role !== "superAdmin") {
      query._id = user.organization;
    }

    const organization = await organizationModel.findOneAndUpdate(
      query,
      params,
      { new: true, runValidators: true },
    );

    return organization;
  }

  // Soft delete organization
 static async update(organizationId, params, user) {
  const query = {
    _id: organizationId,
    deletedAt: null,
  };

  if (user.role !== "superAdmin") {
    query._id = user.organization;
  }

  const organization = await organizationModel.findOneAndUpdate(
    query,
    params,
    { new: true, runValidators: true },
  );

  return organization;
}
}

export default OrganizationService;
