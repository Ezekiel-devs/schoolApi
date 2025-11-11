// src/schema/student.schema.ts
import { z } from 'zod';
import { Gender } from '@prisma/client';

const params = z.object({
  id: z.string().cuid(),
});

export const CreateStudentSchema = z.object({
  body: z.object({
    matricule: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    birthdate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Birthdate must be in YYYY-MM-DD format" }),
    phoneParent: z.string(),
    gender: z.nativeEnum(Gender),
  }),
});

export const UpdateStudentSchema = z.object({
  params,
  body: CreateStudentSchema.shape.body.partial(), // Rend tous les champs optionnels
});

// Schéma pour valider la présence d'un ID dans les paramètres //valide partout...
export const StudentIdParamSchema = z.object({
  params: z.object({
    id: z.string().cuid({ message: 'Invalid student ID format' }),
  }),
});