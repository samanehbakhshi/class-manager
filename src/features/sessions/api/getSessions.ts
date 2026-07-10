import { supabaseAdmin } from "@/src/lib/supabase/admin";

export async function getSessions() {
  const { data, error } = await supabaseAdmin
    .from("sessions")
    .select(
      `
      *,
      class:classes(
        id,
        name,
        subject
      )
    `,
    )
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}
