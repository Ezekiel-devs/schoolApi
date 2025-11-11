import type { NextFunction, Request, Response } from "express";
import { ForbiddenException, ErrorCode, NotFoundException } from "../exceptions/index.js";
import { prisma } from '../db/index.js';
import { Role } from '@prisma/client';

export const canModifyGradeMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const staff = (req as any).user;
    
    if (staff.role === Role.ADMIN || staff.role === Role.DIRECTOR) {
        return next();
    }

    const gradeId = req.params.id;

    if (gradeId) { // Pour UPDATE et DELETE
        const grade = await prisma.grade.findUnique({ where: { id: gradeId } });
        if (!grade) {
            return next(new NotFoundException('Grade not found', ErrorCode.GRADE_NOT_FOUND));
        }
        // Seul l'enseignant qui a créé la note peut la modifier/supprimer
        if (grade.staffId !== staff.id) {
            return next(new ForbiddenException("You are not authorized to modify this grade.", ErrorCode.FORBIDDEN));
        }
    } else { // Pour CREATE
        const { studentId, subjectId } = req.body;
        
        const enrollment = await prisma.enrollment.findFirst({
            where: { studentId, year: { isCurrent: true } },
        });
        if (!enrollment) {
            return next(new ForbiddenException("Student is not enrolled for the current year.", ErrorCode.FORBIDDEN));
        }

        const teachAssignment = await prisma.teach.findFirst({
            where: {
                staffId: staff.id,
                subjectId: subjectId,
                classId: enrollment.classId,
                academicYearId: enrollment.yearId
            }
        });
        if (!teachAssignment) {
            return next(new ForbiddenException("You are not assigned to teach this subject to this student's class.", ErrorCode.FORBIDDEN));
        }
    }

    next();
};