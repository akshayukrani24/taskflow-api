import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import {
  createTaskSchema,
  updateTaskSchema,
} from "../schemas/task.schema";
import {
  createTaskController,
  getTasksController,
  getTaskController,
  updateTaskController,
  deleteTaskController,
} from "../controllers/task.controller";

const router = Router();

router.post("/", authMiddleware, validate(createTaskSchema), createTaskController);
router.get("/", authMiddleware, getTasksController);
router.get("/:id", authMiddleware, getTaskController);
router.put("/:id", authMiddleware, validate(updateTaskSchema), updateTaskController);
router.delete("/:id", authMiddleware, deleteTaskController);

export default router;