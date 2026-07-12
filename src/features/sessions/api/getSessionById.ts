import { supabaseAdmin } from "@/src/lib/supabase/admin";

export async function getSessionById(id: string) {
  const { data, error } = await supabaseAdmin
    .from("sessions")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}
