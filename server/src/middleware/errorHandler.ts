import { Request, Response, NextFunction } from "express";
import { AppError } from "../types";
import { logger } from "../utils/logger";

export const notFound = (req: Request, res: Response, next: NextFunction): void => {
  const err: AppError = new Error(`Route not found: ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
};

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const statusCode = err.statusCode || 500;
  const isProduction = process.env.NODE_ENV === "production";

  logger.error(`[${req.method}] ${req.originalUrl} → ${statusCode}: ${err.message}`);

  // Mongoose validation error
  if (err.name === "ValidationError") {
    res.status(400).json({
      success: false,
      error: "Validation Error",
      message: err.message,
    });
    return;
  }

  // Mongoose cast error (invalid ObjectId)
  if (err.name === "CastError") {
    res.status(400).json({
      success: false,
      error: "Invalid ID format",
    });
    return;
  }

  res.status(statusCode).json({
    success: false,
    error: isProduction && statusCode === 500 ? "Internal Server Error" : err.message,
    ...(isProduction ? {} : { stack: err.stack }),
  });
};
