import { prisma } from '../db/index.js';
import { Prisma } from '@prisma/client';
import { ErrorCode, NotFoundException } from '../exceptions/index.js';

export const createSequence = async (sequenceData: { name: string; number: number; yearId: string; }) => {
    const { yearId, ...rest } = sequenceData;

    // Vérifier si l'année académique existe
    const academicYear = await prisma.academicYear.findUnique({ where: { id: yearId } });
    if (!academicYear) {
        throw new NotFoundException('Academic Year not found', ErrorCode.ACADEMIC_YEAR_NOT_FOUND);
    }

    const dataForPrisma: Prisma.SequenceCreateInput = {
        ...rest,
        year: { connect: { id: yearId } }
    };
    return prisma.sequence.create({ data: dataForPrisma });
}

export const getAllSequences = () => {
    return prisma.sequence.findMany({ include: { year: true } });
}

export const getSequenceById = async (id: string) => {
    const sequence = await prisma.sequence.findUnique({ where: { id }, include: { year: true } });
    if (!sequence) throw new NotFoundException('Sequence not found', ErrorCode.SEQUENCE_NOT_FOUND);
    return sequence;
}

export const updateSequence = (id: string, sequenceData: Prisma.SequenceUpdateInput) => {
    return prisma.sequence.update({ where: { id }, data: sequenceData });
}

export const deleteSequence = (id: string) => {
    return prisma.sequence.delete({ where: { id } });
}