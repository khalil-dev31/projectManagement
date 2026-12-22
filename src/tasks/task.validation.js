import Joi from "joi";

export const createTaskSchema = Joi.object({
  title: Joi.string().trim().min(2).max(100).required(),
  description: Joi.string().allow("").max(1000),
  status: Joi.string().valid("todo", "inProgress", "review", "completed"),
  priority: Joi.string().valid("low", "medium", "high", "urgent"),
  dueDate: Joi.date().iso().allow(null),
  project: Joi.string().hex().length(24).required(),
  assignedTo: Joi.string().hex().length(24).allow(null),
});

export const updateTaskSchema = Joi.object({
  title: Joi.string().trim().min(2).max(100),
  description: Joi.string().allow("").max(1000),
  status: Joi.string().valid("todo", "inProgress", "review", "completed"),
  priority: Joi.string().valid("low", "medium", "high", "urgent"),
  dueDate: Joi.date().iso().allow(null),
  project: Joi.string().hex().length(24),
  assignedTo: Joi.string().hex().length(24).allow(null),
}).min(1);
