import { getCurrentUser } from "@/src/lib/auth/getCurrentUser";
import { supabaseAdmin } from "@/src/lib/supabase/admin";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser();

console.log("CURRENT USER:", currentUser);

    if (!currentUser || currentUser.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const body = await req.json();

    const {
      name,
      subject,
      grade,
      teacher_id,
      start_date,
      start_time,
      session_count,
    } = body;

    const { data, error } = await supabaseAdmin
      .from("classes")
      .insert({
        name,
        subject,
        grade,
        teacher_id,
        start_date,
        start_time,
        session_count,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data, {
      status: 201,
    });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        error: error.message,
      },
      {
        status: 500,
      },
    );
  }
}
