import type { Task } from "../../domain/entities/Task";
import type { TaskRepository } from "../../application/repositories/TaskRepository";

export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[] = [];

  findAll(): Task[] {
    return this.tasks;
  }

  create(data: Omit<Task, "id" | "createdAt" | "completed">): Task {
    const task: Task = {
      id: crypto.randomUUID(),
      title: data.title,
      description: data.description,
      completed: false,
      createdAt: new Date(),
    };
    this.tasks.push(task);
    return task;
  }
}
