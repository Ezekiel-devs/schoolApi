import type { NextFunction, Request, Response } from "express";
import { UnauthorizedException, ErrorCode } from "../exceptions/index.js";
import { prisma } from '../db/index.js';
import { Role } from "@prisma/client";
import type { UserPayload } from './authM.js';

export const roleMiddleware = (allowedRoles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const userPayload = (req as any).user as UserPayload;

    if (!userPayload?.staffId) {
      return next(new UnauthorizedException('Authentication payload is missing', ErrorCode.UNAUTHORIZED));
    }

    const staff = await prisma.staff.findUnique({ where: { id: userPayload.staffId } });

    if (!staff || !allowedRoles.includes(staff.role)) {
      return next(new UnauthorizedException(`Access denied. Required roles: ${allowedRoles.join(', ')}`, ErrorCode.UNAUTHORIZED));
    }

    (req as any).user = staff; // On remplace le payload par l'objet Staff complet
    next();
  };
};