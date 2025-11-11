// src/schema/enrollment.schema.ts
import { z } from 'zod';

const params = z.object({
  id: z.string().cuid(),
});

export const CreateEnrollmentSchema = z.object({
  body: z.object({
    studentId: z.string().cuid(),
    classId: z.string().cuid(),
    yearId: z.string().cuid(),
  }),
});


export const UpdateEnrollmentSchema = z.object({
  params,
  body: CreateEnrollmentSchema.shape.body.partial(),
});

export const enrollmentIdParamsSchema = z.object({ params });