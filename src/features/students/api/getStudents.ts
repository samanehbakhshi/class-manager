import { supabaseAdmin } from "@/src/lib/supabase/admin";

export async function getStudents() {
  const { data, error } = await supabaseAdmin
    .from("students")
    .select(
      `
      national_code,
      phone,
      parent_name,
      parent_phone,
      profile:profiles(
        id,
        first_name,
        last_name,
        is_active
      )
    `,
    )
    .order("created_at", {
      ascending: false,
    });

  if (error) throw error;

  return data;
}
