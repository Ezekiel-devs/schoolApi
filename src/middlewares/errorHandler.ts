import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { HttpException } from '../exceptions/index.js';

export const errorHandler = (error: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(`[ERROR] - ${error.message}`);
  
  if (error instanceof ZodError) {
    return res.status(400).json({ message: "Validation failed", errors: error.issues });
  }
  if (error instanceof HttpException) {
    return res.status(error.statusCode).json({ message: error.message, errorCode: error.errorCode });
  }
  return res.status(500).json({ message: "Internal Server Error" });
};
