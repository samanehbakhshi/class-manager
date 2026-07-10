import { supabaseAdmin } from "@/src/lib/supabase/admin";

export async function getTeachers() {
  const { data, error } = await supabaseAdmin
    .from("profiles")
    .select("id, first_name, last_name")
    .eq("role", "teacher")
    .eq("is_active", true)
    .order("first_name");

  if (error) throw error;

  return data;
}
