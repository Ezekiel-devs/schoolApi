import type { Request, Response } from 'express';
import * as EnrollmentService from '../services/enrollmentS.js';

export const create = async (req: Request, res: Response) => {
    const enrollment = await EnrollmentService.createEnrollment(req.body);
    res.status(201).json(enrollment);
}

export const getAll = async (req: Request, res: Response) => {
    const enrollments = await EnrollmentService.getAllEnrollments();
    res.status(200).json(enrollments);
}

export const remove = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("Enrollment ID is required.");
    
    await EnrollmentService.deleteEnrollment(id);
    res.status(204).send();
}