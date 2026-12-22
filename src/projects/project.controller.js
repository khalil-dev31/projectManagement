
import ProjectService from "./project.service.js";

export default class ProjectController {
  static async create(req, res) {
    try {
      const newProject = await ProjectService.create(
        {
          name: req.body.name,
          description: req.body.description,
          status: req.body.status,
          startDate: req.body.startDate,
          dueDate: req.body.dueDate,
          team: req.body.team,
        },
        req.user,
      );

      res.status(201).json({ newProject });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getAll(req, res) {
    try {
      const projects = await ProjectService.getAll(req.user);

      res.status(200).json({ projects });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getOne(req, res) {
    try {
      const project = await ProjectService.findById(
        req.params.id,
        req.user,
      );

      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }

      res.status(200).json({ project });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async update(req, res) {
    try {
      const updatedProject = await ProjectService.update(
        req.params.id,
        {
          name: req.body.name,
          description: req.body.description,
          status: req.body.status,
          startDate: req.body.startDate,
          dueDate: req.body.dueDate,
          team: req.body.team,
        },
        req.user,
      );

      if (!updatedProject) {
        return res.status(404).json({ message: "Project not found" });
      }

      res.status(200).json({ updatedProject });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async softDelete(req, res) {
    try {
      const deletedProject = await ProjectService.softDelete(
        req.params.id,
        req.user,
      );

      if (!deletedProject) {
        return res.status(404).json({ message: "Project not found" });
      }

      res.status(200).json({
        message: "Project deleted successfully",
        deletedProject,
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}
