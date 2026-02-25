import type { Task } from "../../domain/entities/Task";

export interface TaskRepository {
  findAll(): Task[];
  create(task: Omit<Task, "id" | "createdAt" | "completed">): Task;
}
