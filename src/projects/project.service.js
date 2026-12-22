import projectModel from "./project.model.js";
import teamModel from "../teams/team.model.js";

export default class ProjectService {
  static async create(params, user) {
    const {
      name,
      description,
      status,
      startDate,
      dueDate,
      team,
    } = params;

    if (team) {
      const existingTeam = await teamModel.findOne({
        _id: team,
        organization: user.organization,
        deletedAt: null,
      });

      if (!existingTeam) {
        throw new Error("Team not found in your organization");
      }
    }

    if (startDate && dueDate && new Date(dueDate) < new Date(startDate)) {
      throw new Error("Due date cannot be before start date");
    }

    const newProject = await new projectModel({
      name,
      description,
      status,
      startDate,
      dueDate,
      team: team || null,
      organization: user.organization,
      createdBy: user._id,
    }).save();

    return newProject;
  }

  static async getAll(user) {
    const projects = await projectModel.find({
      organization: user.organization,
      deletedAt: null,
    }).populate("team", "name");

    return projects;
  }

  static async findById(projectId, user) {
    const project = await projectModel.findOne({
      _id: projectId,
      organization: user.organization,
      deletedAt: null,
    }).populate("team", "name");

    return project;
  }

  static async update(projectId, params, user) {
    if (params.team) {
      const existingTeam = await teamModel.findOne({
        _id: params.team,
        organization: user.organization,
        deletedAt: null,
      });

      if (!existingTeam) {
        throw new Error("Team not found in your organization");
      }
    }

    if (params.startDate && params.dueDate && new Date(params.dueDate) < new Date(params.startDate)) {
      throw new Error("Due date cannot be before start date");
    }

    const updatedProject = await projectModel.findOneAndUpdate(
      {
        _id: projectId,
        organization: user.organization,
        deletedAt: null,
      },
      {
        name: params.name,
        description: params.description,
        status: params.status,
        startDate: params.startDate,
        dueDate: params.dueDate,
        team: params.team,
      },
      { new: true, runValidators: true },
    );

    return updatedProject;
  }

  static async softDelete(projectId, user) {
    const deletedProject = await projectModel.findOneAndUpdate(
      {
        _id: projectId,
        organization: user.organization,
        deletedAt: null,
      },
      {
        deletedAt: new Date(),
      },
      { new: true },
    );

    return deletedProject;
  }
}
