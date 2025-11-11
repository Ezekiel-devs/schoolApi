// src/controllers/AcademicYear.controller.ts
import type { Request, Response } from 'express';
import * as AcademicYearService from '../services/yearS.js';

export const create = async (req: Request, res: Response) => {
    const academicYear = await AcademicYearService.createAcademicYear(req.body);
    res.status(201).json(academicYear);
}

export const getAll = async (req: Request, res: Response) => {
    const academicYears = await AcademicYearService.getAllAcademicYears();
    res.status(200).json(academicYears);
}

export const getById = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("AcademicYear ID is required.");
    const academicYear = await AcademicYearService.getAcademicYearById(id);
    res.status(200).json(academicYear);
}

export const update = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("AcademicYear ID is required.");
    const academicYear = await AcademicYearService.updateAcademicYear(id, req.body);
    res.status(200).json(academicYear);
}

export const remove = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("AcademicYear ID is required.");
    await AcademicYearService.deleteAcademicYear(id);
    res.status(204).send();
}