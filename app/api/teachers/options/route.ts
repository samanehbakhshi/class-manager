import { getCurrentUser } from "@/src/lib/auth/getCurrentUser";
import { supabaseAdmin } from "@/src/lib/supabase/admin";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser || currentUser.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const { data, error } = await supabaseAdmin
      .from("profiles")
      .select("id, first_name, last_name")
      .eq("role", "teacher")
      .eq("is_active", true)
      .order("first_name");

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error: any) {
    console.error(error);

    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
