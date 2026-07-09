import { z } from "zod";

export const userSchema = z.object({
  first_name: z.string().min(3),
  last_name: z.string().min(3),
  email: z.email(),
  role: z.enum(["admin", "teacher", "student"]),
  is_active: z.boolean(),
});

export type UserFormValues = z.infer<typeof userSchema>;
