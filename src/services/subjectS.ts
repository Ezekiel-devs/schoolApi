import { prisma } from '../db/index.js';
import type { Subject, Prisma } from '@prisma/client';
import { ErrorCode, NotFoundException } from '../exceptions/index.js';

export const createSubject = (subjectData: Prisma.SubjectCreateInput) => {
    return prisma.subject.create({ data: subjectData });
}

export const getAllSubjects = () => {
    return prisma.subject.findMany();
}

export const getSubjectById = async (id: string) => {
  
    const subject = await prisma.subject.findUnique({ where: { id }});
    if(!subject) {
        throw new NotFoundException('subject not found', ErrorCode.SUBJECT_NOT_FOUND);
    }
    return subject;
}

export const updateSubject = (id: string, subjectData: Partial<Subject>) => {
    return prisma.subject.update({ where: { id }, data: subjectData });
}

export const deleteSubject = (id: string) => {
    return prisma.subject.delete({ where: { id }});
}