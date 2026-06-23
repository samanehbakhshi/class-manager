import { createSupabaseServerClient } from "@/src/lib/supabase/server";


export async function getUsers() {
  const supabase = await createSupabaseServerClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}
