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

  // -----------------------------
  // Update Profile
  // -----------------------------
  const { error: profileError } = await supabaseAdmin
    .from("profiles")
    .update({
      first_name: body.first_name,
      last_name: body.last_name,
      is_active: body.is_active,
    })
    .eq("id", id);

  if (profileError) {
    return NextResponse.json({ error: profileError.message }, { status: 500 });
  }

  // -----------------------------
  // Update Student
  // -----------------------------
  const { error: studentError } = await supabaseAdmin
    .from("students")
    .update({
      national_code: body.national_code,
      phone: body.phone,
      parent_name: body.parent_name,
      parent_phone: body.parent_phone,
    })
    .eq("id", id);

  if (studentError) {
    return NextResponse.json({ error: studentError.message }, { status: 500 });
  }

  // -----------------------------
  // Update Student Classes
  // -----------------------------
  const { error: deleteError } = await supabaseAdmin
    .from("student_classes")
    .delete()
    .eq("student_id", id);

  if (deleteError) {
    return NextResponse.json({ error: deleteError.message }, { status: 500 });
  }

  if (body.class_ids?.length > 0) {
    const rows = body.class_ids.map((classId: string) => ({
      student_id: id,
      class_id: classId,
    }));

    const { error: insertError } = await supabaseAdmin
      .from("student_classes")
      .insert(rows);

    if (insertError) {
      return NextResponse.json({ error: insertError.message }, { status: 500 });
    }
  }

  return NextResponse.json({
    message: "Student updated successfully",
  });
}


  // -----------------------------
  // Delete Student Classes
  // -----------------------------
export async function DELETE(req: Request, { params }: Props) {
  const currentUser = await getCurrentUser();

  if (!currentUser || currentUser.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const { id } = await params;

  const { error } = await supabaseAdmin.auth.admin.deleteUser(id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    message: "Student deleted successfully",
  });
}