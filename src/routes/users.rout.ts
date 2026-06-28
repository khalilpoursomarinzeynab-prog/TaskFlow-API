import { Router } from "express";
import { usersController } from "../controllers/users.controller";
import { requiredAuth } from "../middlewares/requiredAuth";
import { requiredRole } from "../middlewares/requiredRole";

export const usersRouter = Router();

usersRouter.use(requiredAuth);
usersRouter.use(requiredRole("ADMIN"));

usersRouter.get("/", usersController.getUsers);

usersRouter.post("/", usersController.createUser);

usersRouter.patch("/:id", usersController.updateUser);

usersRouter.delete("/:id", usersController.deleteUser);
