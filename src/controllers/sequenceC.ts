import type { Request, Response } from 'express';
import * as SequenceService from '../services/sequenceS.js';

export const create = async (req: Request, res: Response) => {
    const sequence = await SequenceService.createSequence(req.body);
    res.status(201).json(sequence);
}

export const getAll = async (req: Request, res: Response) => {
    const sequences = await SequenceService.getAllSequences();
    res.status(200).json(sequences);
}

export const getById = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("ID is required");
    const sequence = await SequenceService.getSequenceById(id);
    res.status(200).json(sequence);
}

export const update = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("ID is required");
    const sequence = await SequenceService.updateSequence(id, req.body);
    res.status(200).json(sequence);
}

export const remove = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) throw new Error("ID is required");
    await SequenceService.deleteSequence(id);
    res.status(204).send();
}