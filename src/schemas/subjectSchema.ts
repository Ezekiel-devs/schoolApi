import { z } from 'zod';

const params = z.object({
  id: z.string().cuid(),
});

export const CreateSubjectSchema = z.object({
  body: z.object({
    name: z.string(),
    code: z.string(),
    credit: z.number().int().positive(),
    description: z.string(), // Note: Le 'D' majuscule vient de votre schéma Prisma
  }),
});

export const UpdateSubjectSchema = z.object({
  params,
  body: CreateSubjectSchema.shape.body.partial(),
});

export const subjectIdParamsSchema = z.object({ params });
