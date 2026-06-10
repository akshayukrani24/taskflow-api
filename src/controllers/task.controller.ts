import { Request, Response } from "express";
import {
  createTask,
  getUserTasks,
  getTaskById,
  updateTaskById,
  deleteTaskById,
} from "../services/task.service";

const getTaskIdFromParams = (req: Request): string => {
  return String(req.params.id);
};

export const createTaskController = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = (req as any).user.userId;
    const task = await createTask(userId, req.body);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch {
    res.status(500).json({
      success: false,
      message: "Failed to create task",
    });
  }
};

export const getTasksController = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = (req as any).user.userId;
    const tasks = await getUserTasks(userId);

    res.status(200).json({
      success: true,
      message: "Tasks fetched successfully",
      data: tasks,
    });
  } catch {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
    });
  }
};

export const getTaskController = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = (req as any).user.userId;
    const taskId = getTaskIdFromParams(req);

    const task = await getTaskById(userId, taskId);

    if (!task) {
      res.status(404).json({
        success: false,
        message: "Task not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Task fetched successfully",
      data: task,
    });
  } catch {
    res.status(500).json({
      success: false,
      message: "Failed to fetch task",
    });
  }
};

export const updateTaskController = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = (req as any).user.userId;
    const taskId = getTaskIdFromParams(req);

    const task = await updateTaskById(userId, taskId, req.body);

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update task";

    res.status(message === "Task not found" ? 404 : 500).json({
      success: false,
      message,
    });
  }
};

export const deleteTaskController = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = (req as any).user.userId;
    const taskId = getTaskIdFromParams(req);

    await deleteTaskById(userId, taskId);

    res.status(204).send();
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete task";

    res.status(message === "Task not found" ? 404 : 500).json({
      success: false,
      message,
    });
  }
};