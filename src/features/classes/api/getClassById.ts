import { supabaseAdmin } from "@/src/lib/supabase/admin";

export async function getClassById(id: string) {
  const { data, error } = await supabaseAdmin
    .from("classes")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}
