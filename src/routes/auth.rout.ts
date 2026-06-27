import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { requiredAuth } from "../middlewares/requiredAuth";

export const authRouter = Router();


authRouter.post("/register", authController.register);
authRouter.post("/login", authController.login);
authRouter.get("/me", requiredAuth, authController.me);
authRouter.get("/health", authController.healthCheck);
