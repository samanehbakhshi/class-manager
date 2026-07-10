import { z } from "zod";

export const classSchema = z.object({
  name: z.string().min(1, "Class name is required"),
  subject: z.string().min(1, "Subject is required"),
  grade: z.string().min(1, "Grade is required"),
  teacher_id: z.string().uuid("Invalid teacher"),
  start_date: z.string().optional(),
  start_time: z.string().optional(),
  session_count: z.number().min(1).optional(),
});

export type ClassFormValues = z.infer<typeof classSchema>;
