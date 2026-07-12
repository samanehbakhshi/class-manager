import { z } from "zod";

export const sessionSchema = z.object({
  class_id: z.string().uuid(),

  // session_number: z.coerce.number().min(1),

  session_date: z.string(),

  start_time: z.string(),

  end_time: z.string(),

  status: z.enum(["scheduled", "completed", "cancelled"]),

  note: z.string().optional(),
});

export type SessionFormValues = z.infer<typeof sessionSchema>;
