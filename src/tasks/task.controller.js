import TaskService from "./task.service.js";

export default class TaskController {
  static async create(req, res) {
    try {
      const newTask = await TaskService.create(
        {
          title: req.body.title,
          description: req.body.description,
          status: req.body.status,
          priority: req.body.priority,
          dueDate: req.body.dueDate,
          project: req.body.project,
          assignedTo: req.body.assignedTo,
        },
        req.user,
      );

      res.status(201).json({ newTask });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

 
static async getAll(req, res) {
  try {
    const result = await TaskService.getAll(req.user, req.query);

    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}


  static async getOne(req, res) {
    try {
      const task = await TaskService.findById(req.params.id, req.user);

      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }

      res.status(200).json({ task });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async update(req, res) {
    try {
      const updatedTask = await TaskService.update(
        req.params.id,
        {
          title: req.body.title,
          description: req.body.description,
          status: req.body.status,
          priority: req.body.priority,
          dueDate: req.body.dueDate,
          project: req.body.project,
          assignedTo: req.body.assignedTo,
        },
        req.user,
      );

      if (!updatedTask) {
        return res.status(404).json({ message: "Task not found" });
      }

      res.status(200).json({ updatedTask });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async softDelete(req, res) {
    try {
      const deletedTask = await TaskService.softDelete(req.params.id, req.user);

      if (!deletedTask) {
        return res.status(404).json({ message: "Task not found" });
      }

      res.status(200).json({
        message: "Task deleted successfully",
        deletedTask,
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async addComment(req, res) {
    try {
      const task = await TaskService.addComment(
        req.params.id,
        req.body.text,
        req.user,
      );

      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }

      res.status(201).json({
        message: "Comment added successfully",
        comments: task.comments,
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getComments(req, res) {
    try {
      const comments = await TaskService.getComments(req.params.id, req.user);

      if (comments === null) {
        return res.status(404).json({ message: "Task not found" });
      }

      res.status(200).json({ comments });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }


static async getActivities(req, res) {
  try {
    const activities = await TaskService.getActivities(
      req.params.id,
      req.user,
    );

    if (activities === null) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ activities });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

}
