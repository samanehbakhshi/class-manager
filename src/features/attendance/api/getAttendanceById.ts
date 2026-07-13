import { supabaseAdmin } from "@/src/lib/supabase/admin";

export async function getAttendanceById(id: string) {
  const { data, error } = await supabaseAdmin
    .from("attendance")
    .select(
      `
      id,
      session_id,
      student_id,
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
          id,
          name
        )
      )
    `,
    )
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}
