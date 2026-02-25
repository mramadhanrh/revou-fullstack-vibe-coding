import type { TaskRepository } from "../repositories/TaskRepository";

export class GetAllTasks {
  constructor(private taskRepository: TaskRepository) {}

  execute() {
    return this.taskRepository.findAll();
  }
}
