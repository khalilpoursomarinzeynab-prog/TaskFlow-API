import { Router } from "express";
import { requiredAuth } from "../middlewares/requiredAuth";
import { tasksController } from "../controllers/tasks.controller";
import { requiredRole } from "../middlewares/requiredRole";

export const tasksRouter = Router();

tasksRouter.use(requiredAuth);

tasksRouter.get("/mytasks", requiredRole("USER", "LEADER"), tasksController.listMine);

tasksRouter.patch("/:id", tasksController.updateTask);

tasksRouter.use(requiredRole("LEADER"));

tasksRouter.post("/", tasksController.createTask);

tasksRouter.delete("/:id", tasksController.deleteTask);
