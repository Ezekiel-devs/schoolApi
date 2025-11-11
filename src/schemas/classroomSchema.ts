// src/schema/classroom.schema.ts
import { z } from 'zod';
import { Section } from '@prisma/client';

const params = z.object({
  id: z.string().cuid(),
});

export const CreateClassroomSchema = z.object({
  body: z.object({
    name: z.string(),
    section: z.nativeEnum(Section).default(Section.ANGLOPHONE),
  }),
});

export const UpdateClassroomSchema = z.object({
  params,
  body: CreateClassroomSchema.shape.body.partial(),
});

export const classroomIdParamsSchema = z.object({ params });
