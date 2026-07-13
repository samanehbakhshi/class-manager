import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/src/lib/supabase/admin";
import { getCurrentUser } from "@/src/lib/auth/getCurrentUser";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export async function PATCH(req: Request, { params }: Props) {
  const currentUser = await getCurrentUser();

  if (!currentUser || currentUser.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const { id } = await params;

  const body = await req.json();

  const { error } = await supabaseAdmin
    .from("attendance")
    .update({
      session_id: body.session_id,
      student_id: body.student_id,
      status: body.status,
      description: body.description,
    })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    message: "Attendance updated successfully",
  });
}

// Delete Attendance 
export async function DELETE(req: Request, { params }: Props) {
  const currentUser = await getCurrentUser();

  if (!currentUser || currentUser.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const { id } = await params;

  const { error } = await supabaseAdmin
    .from("attendance")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    message: "Attendance deleted successfully",
  });
}