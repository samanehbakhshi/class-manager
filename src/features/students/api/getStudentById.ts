import { supabaseAdmin } from "@/src/lib/supabase/admin";

export async function getStudentById(id: string) {
  const { data, error } = await supabaseAdmin
    .from("students")
    .select(
      `
      id,
      national_code,
      phone,
      parent_name,
      parent_phone,
      profile:profiles(
        id,
        first_name,
        last_name,
        role,
        is_active
      ),
      student_classes(
        class_id
      )
    `,
    )
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}
