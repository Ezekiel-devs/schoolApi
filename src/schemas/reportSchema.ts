import { z } from 'zod';

export const StudentReportQuerySchema = z.object({
  query: z.object({
    studentId: z.string().cuid(),
    yearId: z.string().cuid(),
  }),
});

export const StatsQuerySchema = z.object({
  query: z.object({
    yearId: z.string().cuid(),
  }),
});