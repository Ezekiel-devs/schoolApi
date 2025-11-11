// src/controllers/student.controller.ts
import type { Request, Response } from 'express';
import * as StudentService from '../services/studentS.js';

export const create = async (req: Request, res: Response) => {
    const student = await StudentService.createStudent(req.body);
    res.status(201).json(student);
}

export const getAll = async (req: Request, res: Response) => {
    const students = await StudentService.getAllStudents();
    res.status(200).json(students);
}

export const getById = async (req: Request, res: Response) => {
    const { id } = req.params;
    
    // On ajoute cette garde pour rassurer TypeScript
    if (!id) {
        throw new Error("Student ID is required."); // Ne devrait jamais arriver grâce à Zod
    }
    
    const student = await StudentService.getStudentById(id);
    res.status(200).json(student);
}

export const update = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("Student ID is required.");
    const student = await StudentService.updateStudent(id, req.body);
    res.status(200).json(student);
}

export const remove = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("Student ID is required.");
    await StudentService.deleteStudent(id);
    res.status(204).send();
}