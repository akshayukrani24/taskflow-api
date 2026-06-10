import prisma from "../config/prisma";

interface CreateTaskInput {
  title: string;
  description?: string;
  status?: "TODO" | "IN_PROGRESS" | "COMPLETED";
  priority?: "LOW" | "MEDIUM" | "HIGH";
  dueDate?: string;
}

export const createTask = async (userId: string, data: CreateTaskInput) => {
  return prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      status: data.status || "TODO",
      priority: data.priority || "MEDIUM",
      dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
      userId,
    },
  });
};

export const getUserTasks = async (userId: string) => {
  return prisma.task.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
};

export const getTaskById = async (userId: string, taskId: string) => {
  return prisma.task.findFirst({
    where: {
      id: taskId,
      userId,
    },
  });
};

export const updateTaskById = async (
  userId: string,
  taskId: string,
  data: Partial<CreateTaskInput>
) => {
  const task = await getTaskById(userId, taskId);

  if (!task) {
    throw new Error("Task not found");
  }

  return prisma.task.update({
    where: { id: taskId },
    data: {
      title: data.title,
      description: data.description,
      status: data.status,
      priority: data.priority,
      dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
    },
  });
};

export const deleteTaskById = async (userId: string, taskId: string) => {
  const task = await getTaskById(userId, taskId);

  if (!task) {
    throw new Error("Task not found");
  }

  await prisma.task.delete({
    where: { id: taskId },
  });
};