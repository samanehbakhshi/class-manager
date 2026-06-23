import { createSupabaseServerClient } from "@/src/lib/supabase/server";

export async function getUserById(id: string){
    const supabase = await createSupabaseServerClient();

    const {data, error} = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single();

    if(error){
        throw new Error(error.message);
    }

    return data;
}