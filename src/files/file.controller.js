
import FileService from "./file.service.js";

class FileController {
  static async upload(req, res, next) {
    try {
      const file = await FileService.upload(req.file, req.user, {
        taskId: req.body.taskId,
        projectId: req.body.projectId,
      });

      res.status(201).json({
        message: "File uploaded successfully",
        file,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAll(req, res, next) {
    try {
      const files = await FileService.getAll(req.user);
      res.status(200).json({ files });
    } catch (error) {
      next(error);
    }
  }

  static async download(req, res, next) {
    try {
      const file = await FileService.getById(req.params.id, req.user);

      if (!file) {
        return res.status(404).json({ message: "File not found" });
      }

      res.download(file.path, file.originalName, (error) => {
        if (error && !res.headersSent) {
          next(error);
        }
      });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      await FileService.delete(req.params.id, req.user);

      res.status(200).json({
        message: "File deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

export default FileController;
