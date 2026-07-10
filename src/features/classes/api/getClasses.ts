import { supabaseAdmin } from "@/src/lib/supabase/admin";

export async function getClasses() {
  const { data, error } = await supabaseAdmin
    .from("classes")
    .select(
      `
      *,
      teacher:profiles(
        id,
        first_name,
        last_name
      )
    `,
    )
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}
