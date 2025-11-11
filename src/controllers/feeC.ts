import type { Request, Response } from 'express';
import * as FeeService from '../services/feeS.js';

export const create = async (req: Request, res: Response) => {
    const fee = await FeeService.createStudentFee(req.body);
    res.status(201).json(fee);
}

export const getAll = async (req: Request, res: Response) => {
    const fees = await FeeService.getAllStudentFees();
    res.status(200).json(fees);
}

export const getById = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("ID is required");
    const fee = await FeeService.getStudentFeeById(id);
    res.status(200).json(fee);
}

export const update = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("ID is required");
    const fee = await FeeService.updateStudentFee(id, req.body);
    res.status(200).json(fee);
}

export const remove = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("ID is required");
    await FeeService.deleteStudentFee(id);
    res.status(204).send();
}