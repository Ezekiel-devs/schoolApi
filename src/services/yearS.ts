import { prisma } from '../db/index.js';
import type { AcademicYear, Prisma } from '@prisma/client';
import { ErrorCode, NotFoundException } from '../exceptions/index.js';

export const createAcademicYear = async (yearData: Prisma.AcademicYearCreateInput) => {
    // Logique métier : s'assurer qu'une seule année est 'isCurrent'
    if (yearData.isCurrent) {
        // On met toutes les autres années à `isCurrent: false`
        await prisma.academicYear.updateMany({
            where: { isCurrent: true },
            data: { isCurrent: false },
        });
    }
    return prisma.academicYear.create({ data: yearData });
}

export const getAllAcademicYears = () => {
    return prisma.academicYear.findMany({ orderBy: { label: 'desc' }});
}

export const getAcademicYearById = async (id: string) => {
  
    const academicYear = await prisma.academicYear.findUnique({ where: { id }});
    if(!academicYear) {
        throw new NotFoundException('AcademicYear not found', ErrorCode.ACADEMIC_YEAR_NOT_FOUND);
    }
    return academicYear;
}

export const updateAcademicYear = (id: string, yearData: Partial<AcademicYear>) => {
    return prisma.academicYear.update({ where: { id }, data: yearData });
}

export const deleteAcademicYear = (id: string) => {
    return prisma.academicYear.delete({ where: { id }});
}