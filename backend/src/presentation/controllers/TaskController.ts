import type { Request, Response } from "express";
import { GetAllTasks } from "../../application/use-cases/GetAllTasks";
import { CreateTask } from "../../application/use-cases/CreateTask";
import { InMemoryTaskRepository } from "../../infrastructure/repositories/InMemoryTaskRepository";

const taskRepository = new InMemoryTaskRepository();
const getAllTasks = new GetAllTasks(taskRepository);
const createTask = new CreateTask(taskRepository);

export class TaskController {
  static getAll(_req: Request, res: Response) {
    const tasks = getAllTasks.execute();
    res.json(tasks);
  }

  static create(req: Request, res: Response) {
    const { title, description } = req.body;

    if (!title || !description) {
      res.status(400).json({ error: "title and description are required" });
      return;
    }

    const task = createTask.execute({ title, description });
    res.status(201).json(task);
  }
}
