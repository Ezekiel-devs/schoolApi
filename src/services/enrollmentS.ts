import { prisma } from '../db/index.js';
import { ConflictException, NotFoundException, ErrorCode } from '../exceptions/index.js';

// On définit un type pour les données entrantes, qui correspondent à notre schéma Zod.
type EnrollmentData = {
    studentId: string;
    classId: string;
    yearId: string;
}

export const createEnrollment = async (enrollmentData: EnrollmentData) => {
    const { studentId, classId, yearId } = enrollmentData;

    // 1. Vérifier que les entités parentes existent (en parallèle)
    const [student, classroom, academicYear] = await Promise.all([
        prisma.student.findUnique({ where: { id: studentId } }),
        prisma.classroom.findUnique({ where: { id: classId } }),
        prisma.academicYear.findUnique({ where: { id: yearId } })
    ]);

    if (!student) throw new NotFoundException('Student not found', ErrorCode.STUDENT_NOT_FOUND);
    if (!classroom) throw new NotFoundException('Classroom not found', ErrorCode.CLASSROOM_NOT_FOUND);
    if (!academicYear) throw new NotFoundException('Academic year not found', ErrorCode.ACADEMIC_YEAR_NOT_FOUND);

    // 2. Vérifier que l'inscription n'existe pas déjà
    const existingEnrollment = await prisma.enrollment.findUnique({
        where: { studentId_classId_yearId: { studentId, classId, yearId } }
    });
    if (existingEnrollment) {
        throw new ConflictException('Student is already enrolled in this class for this year', ErrorCode.ENROLLMENT_ALREADY_EXISTS);
    }
    
    // 3. Transformer les données pour correspondre à Prisma.EnrollmentCreateInput
    const dataForPrisma = {
        student: { connect: { id: studentId } },
        classroom: { connect: { id: classId } },
        year: { connect: { id: yearId } }
    };

    return prisma.enrollment.create({ 
        data: dataForPrisma,
        include: { // On inclut les détails pour une réponse plus riche
            student: true,
            classroom: true,
            year: true
        }
    });
}

export const getAllEnrollments = () => {
    return prisma.enrollment.findMany({
        include: {
            student: true,
            classroom: true,
            year: true
        }
    });
}

export const deleteEnrollment = (id: string) => {
    return prisma.enrollment.delete({ where: { id } });
}