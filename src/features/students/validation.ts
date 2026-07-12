import { z } from "zod";

export const studentSchema = z.object({
  email: z.string().email(),

  password: z.string().min(6),

  first_name: z.string().min(2),

  last_name: z.string().min(2),

  national_code: z.string(),

  phone: z.string(),

  parent_name: z.string(),

  parent_phone: z.string(),

  class_ids: z.array(z.string().uuid()),
});

export type StudentFormValues = z.infer<typeof studentSchema>;
