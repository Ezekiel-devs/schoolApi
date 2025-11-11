import { prisma } from '../db/index.js';
import { ErrorCode, NotFoundException } from '../exceptions/index.js';
import { Decimal } from '@prisma/client/runtime/library';

// --- Rapport Académique (Bulletin) ---
export const generateStudentReportCard = async (studentId: string, yearId: string) => {
    const enrollment = await prisma.enrollment.findFirst({
        where: { studentId, yearId },
        include: { student: true, classroom: true, year: true }
    });

    if (!enrollment) {
        throw new NotFoundException(`No enrollment found for student ${studentId} in year ${yearId}`, ErrorCode.ENROLLMENT_NOT_FOUND);
    }

    const grades = await prisma.grade.findMany({
        where: { studentId, sequence: { yearId } },
        include: { subject: true, sequence: true }
    });

    // On utilise un Map pour plus de sécurité et de clarté
    const subjectsReport = new Map<string, {
        subjectName: string;
        grades: { sequence: string, value: Decimal }[];
        average: Decimal;
        credit: number;
    }>();

    for (const grade of grades) {
        // On vérifie si la matière est déjà dans notre Map
        if (!subjectsReport.has(grade.subjectId)) {
            // Si non, on l'initialise
            subjectsReport.set(grade.subjectId, {
                subjectName: grade.subject.name,
                grades: [],
                average: new Decimal(0),
                credit: grade.subject.credit
            });
        }
        
        // CORRECTION 1: On récupère l'entrée de manière sûre.
        // Le '!' est sûr ici car on vient de garantir son existence avec le 'if' juste au-dessus.
        const subjectEntry = subjectsReport.get(grade.subjectId)!;

        subjectEntry.grades.push({
            sequence: grade.sequence.name,
            value: grade.value
        });
    }

    let totalPoints = new Decimal(0);
    let totalCredits = 0;

    for (const subject of subjectsReport.values()) {
        const sum = subject.grades.reduce((acc, grade) => acc.plus(grade.value), new Decimal(0));
        
        // On ajoute une garde pour la division par zéro
        if (subject.grades.length > 0) {
            subject.average = sum.dividedBy(subject.grades.length).toDecimalPlaces(2);
        }
        
        totalPoints = totalPoints.plus(subject.average.times(subject.credit));
        totalCredits += subject.credit;

    }
    
    const generalAverage = totalCredits > 0 
        ? totalPoints.dividedBy(totalCredits).toDecimalPlaces(2)
        : new Decimal(0);

    // On transforme les Decimals en `number` seulement au moment de la réponse JSON
    const finalReport = Array.from(subjectsReport.values()).map(subject => ({
        ...subject,
        average: subject.average.toNumber() // Conversion en nombre pour le JSON
    }));

    return {
        student: {
            firstName: enrollment.student.firstName,
            lastName: enrollment.student.lastName,
            matricule: enrollment.student.matricule,
            birthdate: enrollment.student.birthdate
        },
        academicYear: enrollment.year.label,
        classroom: enrollment.classroom.name,
        report: finalReport,
        generalAverage: generalAverage.toNumber()  // Conversion en nombre pour le JSON
    };
}


// --- Rapport Financier ---
export const generateStudentFinancialReport = async (studentId: string, yearId: string) => {
    const studentFee = await prisma.studentFee.findFirst({
        where: { studentId, yearId },
        include: {
            student: { select: { firstName: true, lastName: true, matricule: true }},
            year: true,
            Payment: { orderBy: { datePay: 'asc' } }
        }
    });

    if (!studentFee) {
        throw new NotFoundException(`No fee record found for student ${studentId} in year ${yearId}`, ErrorCode.STUDENT_FEE_NOT_FOUND);
    }
    return studentFee;
}


// --- Statistiques d'Effectifs ---
export const getClassEnrollmentStats = async (yearId: string) => {
    const academicYear = await prisma.academicYear.findUnique({ where: { id: yearId } });
    if (!academicYear) throw new NotFoundException('Academic year not found', ErrorCode.ACADEMIC_YEAR_NOT_FOUND);

    const stats = await prisma.enrollment.groupBy({
        by: ['classId'],
        where: { yearId },
        _count: { _all: true },
    });
    
    const classIds = stats.map(s => s.classId);
    const classrooms = await prisma.classroom.findMany({
        where: { id: { in: classIds } },
        select: { id: true, name: true }
    });
    
    const classroomMap = new Map(classrooms.map(c => [c.id, c.name]));

    const result = stats.map(stat => ({
        classId: stat.classId,
        className: classroomMap.get(stat.classId) || 'Unknown Class',
        studentCount: stat._count._all
    }));

    return {
        academicYear: academicYear.label,
        stats: result
    };
}