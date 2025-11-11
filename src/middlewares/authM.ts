import type { NextFunction, Request, Response } from "express";
import { UnauthorizedException, ErrorCode } from "../exceptions/index.js";
import { verifyToken } from "../utils/jwt.js";
import { prisma } from '../db/index.js';

export interface UserPayload {
  staffId: string;
  // On pourrait ajouter 'role' ici plus tard
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(' ')[1];

  if (!token) return next(new UnauthorizedException('Token required', ErrorCode.UNAUTHORIZED));
  
  try {
    const payload = verifyToken(token) as { staffId: string };
    const user = await prisma.staff.findUnique({ where: { id: payload.staffId } });

    if (!user) return next(new UnauthorizedException('User not found', ErrorCode.UNAUTHORIZED));
    (req as any).user = payload; 

    next();
  } catch (error) {
    return next(new UnauthorizedException('Invalid token', ErrorCode.UNAUTHORIZED));
  }
};