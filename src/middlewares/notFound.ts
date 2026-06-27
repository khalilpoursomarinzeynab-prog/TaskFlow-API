import { Request, Response, NextFunction } from "express";
import { AppError } from "../utiles/AppError";

export function notFound(req: Request, res: Response, next: NextFunction) {
  next(new AppError(`Route not found: ${req.method} ${req.path}`, 404));
}
