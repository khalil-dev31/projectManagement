import teamModel from "./team.model.js";

export default class TeamService {
  static async create(params, user) {
    const { name, description, manager, members } = params;

    const newTeam = await new teamModel({
      name,
      description,
      manager,
      members,
      organization: user.organization,
    }).save();

    return newTeam;
  }

  static async getAll(user) {
    const teams = await teamModel.find({
      organization: user.organization,
      deletedAt: null,
    });

    return teams;
  }

  static async findById(teamId, user) {
    const team = await teamModel.findOne({
      _id: teamId,
      organization: user.organization,
      deletedAt: null,
    });

    return team;
  }

  static async update(teamId, params, user) {
    const updatedTeam = await teamModel.findOneAndUpdate(
      {
        _id: teamId,
        organization: user.organization,
        deletedAt: null,
      },
      params,
      { new: true, runValidators: true },
    );

    return updatedTeam;
  }

  static async softDelete(teamId, user) {
  const deletedTeam = await teamModel.findOneAndUpdate(
    {
      _id: teamId,
      organization: user.organization,
      deletedAt: null,
    },
    {
      deletedAt: new Date(),
    },
    { new: true },
  );

  return deletedTeam;
}

static async getEmployees(user) {
  const employees = await userModel.find({
    organization: user.organization,
    role: { $in: ["employee", "manager"] },
    deletedAt: null,
  }).select("-password -refreshTokenHash -refreshTokenExpiresAt");

  return employees;
}

static async updateEmployee(employeeId, params, user) {
  const updatedEmployee = await userModel.findOneAndUpdate(
    {
      _id: employeeId,
      organization: user.organization,
      role: { $in: ["employee", "manager"] },
      deletedAt: null,
    },
    {
      firstName: params.firstName,
      lastName: params.lastName,
      email: params.email,
      role: params.role,
    },
    { new: true, runValidators: true },
  ).select("-password -refreshTokenHash -refreshTokenExpiresAt");

  return updatedEmployee;
}
}
