// src/controllers/teach.controller.ts
import type { Request, Response } from 'express';
import * as TeachService from '../services/teachS.js';

export const create = async (req: Request, res: Response) => {
    const assignment = await TeachService.createTeachAssignment(req.body);
    res.status(201).json(assignment);
}

export const getAll = async (req: Request, res: Response) => {
    const assignments = await TeachService.getAllTeachAssignments();
    res.status(200).json(assignments);
}

export const remove = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("Assignment ID is required.");
    
    await TeachService.deleteTeachAssignment(id);
    res.status(204).send();
}