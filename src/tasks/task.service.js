import taskModel from "./task.model.js";
import projectModel from "../projects/project.model.js";
import userModel from "../users/user.model.js";
import activityModel from "./activity.model.js";
import { sendEmail } from "../config/email.js";

export default class TaskService {
  static async logActivity(task, user, action, details = "") {
    const activity = await new activityModel({
      task: task._id,
      organization: user.organization,
      user: user._id,
      action,
      details,
    }).save();

    return activity;
  }

  
static async create(params, user) {
  const {
    title,
    description,
    status,
    priority,
    dueDate,
    project,
    assignedTo,
  } = params;

  const existingProject = await projectModel.findOne({
    _id: project,
    organization: user.organization,
    deletedAt: null,
  });

  if (!existingProject) {
    throw new Error("Project not found in your organization");
  }

  let employee = null;

  if (assignedTo) {
    employee = await userModel.findOne({
      _id: assignedTo,
      organization: user.organization,
      role: { $in: ["employee", "manager"] },
      deletedAt: null,
    });

    if (!employee) {
      throw new Error("Assigned employee not found in your organization");
    }
  }

  const newTask = await new taskModel({
    title,
    description,
    status,
    priority,
    dueDate,
    project,
    assignedTo: assignedTo || null,
    organization: user.organization,
    createdBy: user._id,
  }).save();

  await this.logActivity(
    newTask,
    user,
    "created",
    `Task "${newTask.title}" was created`,
  );

  if (employee) {
    try {
      await sendEmail({
        to: employee.email,
        subject: "New Task Assigned",
        html: `
          <h2>You have a new task!</h2>
          <p>Hello ${employee.firstName},</p>
          <p>A new task has been assigned to you.</p>
          <p><strong>Task:</strong> ${newTask.title}</p>
          <p><strong>Description:</strong> ${newTask.description || "No description"}</p>
          <p><strong>Priority:</strong> ${newTask.priority}</p>
          <p><strong>Due Date:</strong> ${newTask.dueDate || "Not specified"}</p>
        `,
      });
    } catch (error) {
      console.error("Task assignment email failed:", error.message);
    }
  }

  return newTask;
}


  
static async getAll(user, query = {}) {
  const {
    search,
    status,
    priority,
    project,
    sortBy = "createdAt",
    order = "desc",
    page = 1,
    limit = 10,
  } = query;

  const filter = {
    organization: user.organization,
    deletedAt: null,
  };

  if (search) {
    filter.title = { $regex: search, $options: "i" };
  }

  if (status) {
    filter.status = status;
  }

  if (priority) {
    filter.priority = priority;
  }

  if (project) {
    filter.project = project;
  }

  const allowedSortFields = ["createdAt", "dueDate", "priority", "title"];
  const safeSortBy = allowedSortFields.includes(sortBy)
    ? sortBy
    : "createdAt";

  const safeOrder = order === "asc" ? 1 : -1;
  const pageNumber = Math.max(1, Number(page) || 1);
  const limitNumber = Math.min(100, Math.max(1, Number(limit) || 10));

  const [tasks, total] = await Promise.all([
    taskModel.find(filter)
      .populate("project", "name")
      .populate("assignedTo", "firstName lastName email")
      .sort({ [safeSortBy]: safeOrder })
      .skip((pageNumber - 1) * limitNumber)
      .limit(limitNumber),

    taskModel.countDocuments(filter),
  ]);

  return {
    tasks,
    total,
    page: pageNumber,
    totalPages: Math.ceil(total / limitNumber),
  };
}


  static async findById(taskId, user) {
    return await taskModel.findOne({
      _id: taskId,
      organization: user.organization,
      deletedAt: null,
    })
      .populate("project", "name")
      .populate("assignedTo", "firstName lastName email");
  }

  static async update(taskId, params, user) {
    const existingTask = await taskModel.findOne({
      _id: taskId,
      organization: user.organization,
      deletedAt: null,
    });

    if (!existingTask) {
      return null;
    }

    if (params.project) {
      const project = await projectModel.findOne({
        _id: params.project,
        organization: user.organization,
        deletedAt: null,
      });

      if (!project) {
        throw new Error("Project not found in your organization");
      }
    }

    if (params.assignedTo) {
      const employee = await userModel.findOne({
        _id: params.assignedTo,
        organization: user.organization,
        role: { $in: ["employee", "manager"] },
        deletedAt: null,
      });

      if (!employee) {
        throw new Error("Assigned employee not found in your organization");
      }
    }

    const statusChanged =
      params.status && params.status !== existingTask.status;

    const assignmentChanged =
      params.assignedTo &&
      String(params.assignedTo) !== String(existingTask.assignedTo);

    const updatedTask = await taskModel.findOneAndUpdate(
      {
        _id: taskId,
        organization: user.organization,
        deletedAt: null,
      },
      {
        title: params.title,
        description: params.description,
        status: params.status,
        priority: params.priority,
        dueDate: params.dueDate,
        project: params.project,
        assignedTo: params.assignedTo,
      },
      { new: true, runValidators: true },
    );

    if (statusChanged) {
      await this.logActivity(
        updatedTask,
        user,
        "statusChanged",
        `Status changed from ${existingTask.status} to ${updatedTask.status}`,
      );
    }

   
if (assignmentChanged) {
  await this.logActivity(
    updatedTask,
    user,
    "assigned",
    `Task assigned to ${params.assignedTo}`,
  );

  const employee = await userModel.findOne({
    _id: params.assignedTo,
    organization: user.organization,
    role: { $in: ["employee", "manager"] },
    deletedAt: null,
  });

  if (employee) {
    try {
      await sendEmail({
        to: employee.email,
        subject: "Task Assigned to You",
        html: `
          <h2>Task Assignment</h2>
          <p>Hello ${employee.firstName},</p>
          <p>A task has been assigned to you.</p>
          <p><strong>Task:</strong> ${updatedTask.title}</p>
          <p><strong>Priority:</strong> ${updatedTask.priority}</p>
          <p><strong>Description:</strong> ${updatedTask.description || "No description"}</p>
        `,
      });
    } catch (error) {
      console.error("Task reassignment email failed:", error.message);
    }
  }
}


    await this.logActivity(
      updatedTask,
      user,
      "updated",
      `Task "${updatedTask.title}" was updated`,
    );

    return updatedTask;
  }

  static async softDelete(taskId, user) {
    const deletedTask = await taskModel.findOneAndUpdate(
      {
        _id: taskId,
        organization: user.organization,
        deletedAt: null,
      },
      {
        deletedAt: new Date(),
      },
      { new: true },
    );

    if (deletedTask) {
      await this.logActivity(
        deletedTask,
        user,
        "deleted",
        `Task "${deletedTask.title}" was deleted`,
      );
    }

    return deletedTask;
  }

  static async addComment(taskId, text, user) {
    if (!text || !text.trim()) {
      throw new Error("Comment cannot be empty");
    }

    const updatedTask = await taskModel.findOneAndUpdate(
      {
        _id: taskId,
        organization: user.organization,
        deletedAt: null,
      },
      {
        $push: {
          comments: {
            text: text.trim(),
            createdBy: user._id,
          },
        },
      },
      { new: true },
    ).populate("comments.createdBy", "firstName lastName");

    if (updatedTask) {
      await this.logActivity(
        updatedTask,
        user,
        "commentAdded",
        "A comment was added",
      );
    }

    return updatedTask;
  }

  static async getComments(taskId, user) {
    const task = await taskModel.findOne({
      _id: taskId,
      organization: user.organization,
      deletedAt: null,
    }).populate("comments.createdBy", "firstName lastName");

    return task ? task.comments : null;
  }

static async getActivities(taskId, user) {
  const task = await taskModel.findOne({
    _id: taskId,
    organization: user.organization,
    deletedAt: null,
  });

  if (!task) {
    return null;
  }

  const activities = await activityModel.find({
    task: taskId,
    organization: user.organization,
  })
    .populate("user", "firstName lastName email")
    .sort({ createdAt: -1 });

  return activities;
}

}
