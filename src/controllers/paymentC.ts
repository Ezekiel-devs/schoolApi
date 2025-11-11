import type { Request, Response } from 'express';
import * as PaymentService from '../services/paymentS.js';

export const create = async (req: Request, res: Response) => {
    const result = await PaymentService.createPayment(req.body);
    res.status(201).json(result);
}

export const getForFee = async (req: Request, res: Response) => {
    const { studentFeeId } = req.params;
    if (!studentFeeId) throw new Error("Student Fee ID is required.");
    const payments = await PaymentService.getPaymentsForFee(studentFeeId);
    res.status(200).json(payments);
}

export const remove = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("Payment ID is required.");
    await PaymentService.deletePayment(id);
    res.status(204).send();
}