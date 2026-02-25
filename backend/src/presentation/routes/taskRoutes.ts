import { Router } from "express";
import { TaskController } from "../controllers/TaskController";

const taskRoutes = Router();

taskRoutes.get("/", TaskController.getAll);
taskRoutes.post("/", TaskController.create);

export default taskRoutes;
