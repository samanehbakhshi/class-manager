import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/src/lib/supabase/admin";
import { getCurrentUser } from "@/src/lib/auth/getCurrentUser";

export async function POST(req: Request) {
  const currentUser = await getCurrentUser();

  if (!currentUser || currentUser.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await req.json();

  const { error } = await supabaseAdmin.from("attendance").insert({
    session_id: body.session_id,
    student_id: body.student_id,
    status: body.status,
    description: body.description,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    message: "Attendance created successfully",
  });
}
