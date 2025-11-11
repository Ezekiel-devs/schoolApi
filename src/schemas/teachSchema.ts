// src/schema/teach.schema.ts
import { z } from 'zod';

const params = z.object({
  id: z.string().cuid(),
});

export const CreateTeachSchema = z.object({
  body: z.object({
    staffId: z.string().cuid(),
    subjectId: z.string().cuid(),
    classId: z.string().cuid(),
    academicYearId: z.string().cuid(),
  }),
});

export const UpdateTeachSchema = z.object({
  params,
  body: CreateTeachSchema.shape.body.partial(),
});

export const teachIdParamsSchema = z.object({ params });