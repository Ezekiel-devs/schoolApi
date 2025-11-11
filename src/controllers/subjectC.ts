// src/controllers/Subject.controller.ts
import type { Request, Response } from 'express';
import * as SubjectService from '../services/subjectS.js';

export const create = async (req: Request, res: Response) => {
    const subject = await SubjectService.createSubject(req.body);
    res.status(201).json(subject);
}

export const getAll = async (req: Request, res: Response) => {
    const subjects = await SubjectService.getAllSubjects();
    res.status(200).json(subjects);
}

export const getById = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("Subject ID is required.");
    const subject = await SubjectService.getSubjectById(id);
    res.status(200).json(subject);
}

export const update = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("Subject ID is required.");
    const subject = await SubjectService.updateSubject(id, req.body);
    res.status(200).json(subject);
}

export const remove = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("Subject ID is required.");
    await SubjectService.deleteSubject(id);
    res.status(204).send();
}