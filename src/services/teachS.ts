// src/services/teach.service.ts
import { prisma } from '../db/index.js';
import { ConflictException, NotFoundException, ErrorCode } from '../exceptions/index.js';

type TeachData = {
    staffId: string;
    subjectId: string;
    classId: string;
    academicYearId: string;
}

export const createTeachAssignment = async (teachData: TeachData) => {
    const { staffId, subjectId, classId, academicYearId } = teachData;

    // 1. Vérifier que toutes les entités parentes existent
    const [staff, subject, classroom, academicYear] = await Promise.all([
        prisma.staff.findUnique({ where: { id: staffId } }),
        prisma.subject.findUnique({ where: { id: subjectId } }),
        prisma.classroom.findUnique({ where: { id: classId } }),
        prisma.academicYear.findUnique({ where: { id: academicYearId } })
    ]);

    if (!staff) throw new NotFoundException('Staff member not found', ErrorCode.STAFF_NOT_FOUND);
    if (!subject) throw new NotFoundException('Subject not found', ErrorCode.SUBJECT_NOT_FOUND);
    if (!classroom) throw new NotFoundException('Classroom not found', ErrorCode.CLASSROOM_NOT_FOUND);
    if (!academicYear) throw new NotFoundException('Academic year not found', ErrorCode.ACADEMIC_YEAR_NOT_FOUND);

    // 2. Vérifier que l'affectation n'existe pas déjà (@@unique)
    const existingAssignment = await prisma.teach.findUnique({
        where: { classId_subjectId_staffId_academicYearId: { classId, subjectId, staffId, academicYearId } }
    });
    if (existingAssignment) {
        throw new ConflictException('This teacher is already assigned to this subject in this class for this year', ErrorCode.TEACH_ALREADY_EXISTS);
    }

    // 3. Transformer les données pour Prisma
    const dataForPrisma = {
        staff: { connect: { id: staffId } },
        subject: { connect: { id: subjectId } },
        classroom: { connect: { id: classId } },
        academicYear: { connect: { id: academicYearId } }
    };

    return prisma.teach.create({
        data: dataForPrisma,
        include: {
            staff: { select: { id: true, firstName: true, lastName: true } },
            subject: true,
            classroom: true,
            academicYear: true
        }
    });
}

export const getAllTeachAssignments = () => {
    return prisma.teach.findMany({
        include: {
            staff: { select: { id: true, firstName: true, lastName: true } },
            subject: true,
            classroom: true,
            academicYear: true
        }
    });
}

export const deleteTeachAssignment = (id: string) => {
    return prisma.teach.delete({ where: { id } });
}