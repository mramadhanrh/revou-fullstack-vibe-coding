import type { TaskRepository } from "../repositories/TaskRepository";

export class CreateTask {
  constructor(private taskRepository: TaskRepository) {}

  execute(data: { title: string; description: string }) {
    return this.taskRepository.create(data);
  }
}
