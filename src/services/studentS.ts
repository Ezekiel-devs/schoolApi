// src/services/student.service.ts
import type { Student } from '@prisma/client';
import { prisma } from '../db/index.js';
import { ConflictException, NotFoundException, ErrorCode } from '../exceptions/index.js';

export const createStudent = async (studentData: Omit<Student, 'id'|'createdAt'|'updatedAt'>) => {
    const existingStudent = await prisma.student.findUnique({ where: { matricule: studentData.matricule }});
    if(existingStudent) {
        throw new ConflictException('Student with this matricule already exists', ErrorCode.STUDENT_ALREADY_EXISTS);
    }
    return prisma.student.create({ data: studentData });
}

export const getAllStudents = () => {
    return prisma.student.findMany();
}

export const getStudentById = async (id: string) => {
  
    const student = await prisma.student.findUnique({ where: { id }});
    if(!student) {
        throw new NotFoundException('Student not found', ErrorCode.STUDENT_NOT_FOUND);
    }
    return student;
}

export const updateStudent = (id: string, studentData: Partial<Student>) => {
    return prisma.student.update({ where: { id }, data: studentData });
}

export const deleteStudent = (id: string) => {
    return prisma.student.delete({ where: { id }});
}