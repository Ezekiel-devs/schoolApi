import type { Classroom } from '@prisma/client';
import { prisma } from '../db/index.js';
import { ErrorCode, NotFoundException } from '../exceptions/index.js';


export const createClassroom = (classroomData: Omit<Classroom, 'id'|'createdAt'|'updatedAt'>) => {
    return prisma.classroom.create({ data: classroomData });
}

export const getAllClassrooms = () => {
    return prisma.classroom.findMany();
}

export const getClassroomById = async (id: string) => {
  
    const classroom = await prisma.classroom.findUnique({ where: { id }});
    if(!classroom) {
        throw new NotFoundException('Classroom not found', ErrorCode.CLASSROOM_NOT_FOUND);
    }
    return classroom;
}

export const updateClassroom = (id: string, classroomData: Partial<Classroom>) => {
    return prisma.classroom.update({ where: { id }, data: classroomData });
}

export const deleteClassroom = (id: string) => {
    return prisma.classroom.delete({ where: { id }});
}