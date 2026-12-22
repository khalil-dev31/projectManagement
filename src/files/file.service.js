
import fs from "fs/promises";
import File from "./file.model.js";
import Task from "../tasks/task.model.js";
import Project from "../projects/project.model.js";

class FileService {
  static async upload(file, user, { taskId, projectId } = {}) {
    if (!file) {
      throw new Error("No file uploaded");
    }

    if (taskId) {
      const task = await Task.findOne({
        _id: taskId,
        organization: user.organization,
        deletedAt: null,
      });

      if (!task) {
        await fs.unlink(file.path);
        throw new Error("Task not found");
      }
    }

    if (projectId) {
      const project = await Project.findOne({
        _id: projectId,
        organization: user.organization,
        deletedAt: null,
      });

      if (!project) {
        await fs.unlink(file.path);
        throw new Error("Project not found");
      }
    }

    const newFile = await File.create({
      originalName: file.originalname,
      filename: file.filename,
      path: file.path,
      mimeType: file.mimetype,
      size: file.size,
      uploadedBy: user._id,
      organization: user.organization,
      task: taskId || null,
      project: projectId || null,
    });

    return newFile;
  }

  static async getAll(user) {
    return await File.find({
      organization: user.organization,
    })
      .select("-path")
      .populate("uploadedBy", "firstName lastName email")
      .sort({ createdAt: -1 });
  }

  static async getById(fileId, user) {
    return await File.findOne({
      _id: fileId,
      organization: user.organization,
    }).populate("uploadedBy", "firstName lastName email");
  }

  static async delete(fileId, user) {
    const file = await File.findOne({
      _id: fileId,
      organization: user.organization,
    });

    if (!file) {
      throw new Error("File not found");
    }

    await fs.unlink(file.path).catch(() => {});
    await file.deleteOne();

    return true;
  }
}

export default FileService;
