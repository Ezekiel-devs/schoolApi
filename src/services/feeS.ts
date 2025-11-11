import { prisma } from '../db/index.js';
import { Prisma } from '@prisma/client';
import { ErrorCode, NotFoundException } from '../exceptions/index.js';

type FeeData = {
    total: number;
    description: string;
    studentId: string;
    yearId: string;
}

export const createStudentFee = async (feeData: FeeData) => {
    const { studentId, yearId, total, description } = feeData;
    
    const [student, academicYear] = await Promise.all([
        prisma.student.findUnique({ where: { id: studentId } }),
        prisma.academicYear.findUnique({ where: { id: yearId } })
    ]);
    
    if (!student) throw new NotFoundException('Student not found', ErrorCode.STUDENT_NOT_FOUND);
    if (!academicYear) throw new NotFoundException('Academic year not found', ErrorCode.ACADEMIC_YEAR_NOT_FOUND);

    const dataForPrisma: Prisma.StudentFeeCreateInput = {
        total,
        remaining: total,
        description,
        student: { connect: { id: studentId } },
        year: { connect: { id: yearId } },
    };

    return prisma.studentFee.create({ data: dataForPrisma });
}

export const getAllStudentFees = () => {
    return prisma.studentFee.findMany({
        include: { 
            student: { select: { id: true, firstName: true, lastName: true, matricule: true }},
            year: { select: { label: true }}
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
}

export const getStudentFeeById = async (id: string) => {
    const studentFee = await prisma.studentFee.findUnique({
        where: { id },
        include: {
            student: true,
            year: true,
            Payment: { // Inclure les paiements associés
                orderBy: {
                    datePay: 'asc'
                }
            }
        }
    });
    if (!studentFee) throw new NotFoundException('Student Fee record not found', ErrorCode.STUDENT_FEE_NOT_FOUND);
    return studentFee;
}

export const updateStudentFee = (id: string, feeData: Prisma.StudentFeeUpdateInput) => {
    return prisma.studentFee.update({
        where: { id },
        data: feeData
    });
}

export const deleteStudentFee = (id: string) => {
    // On pourrait ajouter une logique ici pour s'assurer qu'on ne supprime pas
    // une facture qui a déjà des paiements.
    return prisma.studentFee.delete({ where: { id } });
}