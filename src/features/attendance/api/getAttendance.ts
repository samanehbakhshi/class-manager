import { supabaseAdmin } from "@/src/lib/supabase/admin";

export async function getAttendances() {
  const { data, error } = await supabaseAdmin
    .from("attendance")
    .select(
      `
      id,
      status,
      description,

      student:students(
        id,
        profile:profiles(
          first_name,
          last_name
        )
      ),

      session:sessions(
        id,
        session_number,
        class:classes(
          name
        )
      )
    `,
    )
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}
