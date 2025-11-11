import type { Request, Response } from 'express';
import * as GradeService from '../services/gradeS.js';
import { ErrorCode, UnauthorizedException } from '../exceptions/index.js';

export const create = async (req: Request, res: Response) => {
    const staff = (req as any).user;
    if (!staff) throw new UnauthorizedException('Not authenticated', ErrorCode.UNAUTHORIZED);
    
    const grade = await GradeService.createGrade(req.body, staff.id);
    res.status(201).json(grade);
}

export const update = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { value } = req.body;
    if (!id) throw new Error("ID is required.");

    const grade = await GradeService.updateGrade(id, value);
    res.status(200).json(grade);
}

export const remove = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("ID is required.");
    
    await GradeService.deleteGrade(id);
    res.status(204).send();
}

export const getByStudent = async (req: Request, res: Response) => {
    const { studentId } = req.params;
    if (!studentId) throw new Error("Student ID is required.");
    
    const grades = await GradeService.getGradesByStudent(studentId);
    res.status(200).json(grades);
}