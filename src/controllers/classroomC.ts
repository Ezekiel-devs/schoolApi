import type { Request, Response } from 'express';
import * as ClassroomService from '../services/classroomS.js';

export const create = async (req: Request, res: Response) => {
    const classroom = await ClassroomService.createClassroom(req.body);
    res.status(201).json(classroom);
}

export const getAll = async (req: Request, res: Response) => {
    const classrooms = await ClassroomService.getAllClassrooms();
    res.status(200).json(classrooms);
}

export const getById = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("Classroom ID is required.");
    const classroom = await ClassroomService.getClassroomById(id);
    res.status(200).json(classroom);
}

export const update = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("Classroom ID is required.");
    const classroom = await ClassroomService.updateClassroom(id, req.body);
    res.status(200).json(classroom);
}

export const remove = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("Classroom ID is required.");
    await ClassroomService.deleteClassroom(id);
    res.status(204).send();
}