// src/services/grade.service.ts
import { prisma } from '../db/index.js';
import { Prisma } from '@prisma/client';
import { NotFoundException } from '../exceptions/index.js';

export const createGrade = (gradeData: { value: number; studentId: string; subjectId: string; sequenceId: string; }, staffId: string) => {
    const dataForPrisma: Prisma.GradeCreateInput = {
        value: gradeData.value,
        student: { connect: { id: gradeData.studentId } },
        subject: { connect: { id: gradeData.subjectId } },
        sequence: { connect: { id: gradeData.sequenceId } },
        staff: { connect: { id: staffId } }
    };
    return prisma.grade.create({ data: dataForPrisma });
}

export const updateGrade = (id: string, value: number) => {
    return prisma.grade.update({ where: { id }, data: { value } });
}

export const deleteGrade = (id: string) => {
    return prisma.grade.delete({ where: { id } });
}

export const getGradesByStudent = (studentId: string) => {
    return prisma.grade.findMany({ 
        where: { studentId },
        include: {
            subject: { select: { name: true, code: true }},
            sequence: { select: { name: true }},
            staff: { select: { firstName: true, lastName: true }}
        }
    });
}