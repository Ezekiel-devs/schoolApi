import type { Request, Response } from 'express';
import { registerStaff, loginStaff } from '../services/staffS.js';

export const register = async (req: Request, res: Response) => {
  const staffData = req.body;
  const result = await registerStaff(staffData);
  res.status(201).json(result);
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const result = await loginStaff(email, password);
  res.status(200).json(result);
}

export const me = (req: Request, res: Response) => {
    // La logique pour cette route sera dans le middleware d'auth
    res.status(200).json((req as any).user);
}