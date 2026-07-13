import { z } from "zod";

export const attendanceSchema = z.object({
  session_id: z.string().uuid(),

  student_id: z.string().uuid(),

  status: z.enum(["present", "absent", "late", "excused"]),

  description: z.string().optional(),
});

export type AttendanceFormValues = z.infer<typeof attendanceSchema>;
