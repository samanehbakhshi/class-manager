import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/src/lib/supabase/admin";
import { getCurrentUser } from "@/src/lib/auth/getCurrentUser";

export async function POST(req: Request) {
  const currentUser = await getCurrentUser();

  if (!currentUser || currentUser.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await req.json();

  const { data: authUser, error: authError } =
    await supabaseAdmin.auth.admin.createUser({
      email: body.email,
      password: body.password,
      email_confirm: true,
    });

  if (authError) {
    return NextResponse.json({ error: authError.message }, { status: 500 });
  }
  const { error: profileError } = await supabaseAdmin.from("profiles").insert({
    id: authUser.user.id,
    first_name: body.first_name,
    last_name: body.last_name,
    role: "student",
    is_active: true,
  });

  if (profileError) {
    // if profile did not create remove Auth user
    await supabaseAdmin.auth.admin.deleteUser(authUser.user.id);

    return NextResponse.json({ error: profileError.message }, { status: 500 });
  }

  // create student
  const { error: studentError } = await supabaseAdmin.from("students").insert({
    id: authUser.user.id,
    national_code: body.national_code,
    phone: body.phone,
    parent_name: body.parent_name,
    parent_phone: body.parent_phone,
  });

  if (studentError) {
    await supabaseAdmin.from("profiles").delete().eq("id", authUser.user.id);

    await supabaseAdmin.auth.admin.deleteUser(authUser.user.id);

    return NextResponse.json({ error: studentError.message }, { status: 500 });
  }

  // register students in classes
  if (body.class_ids?.length) {
    const rows = body.class_ids.map((classId: string) => ({
      student_id: authUser.user.id,
      class_id: classId,
    }));

    const { error: classesError } = await supabaseAdmin
      .from("student_classes")
      .insert(rows);

    if (classesError) {
      return NextResponse.json(
        { error: classesError.message },
        { status: 500 },
      );
    }
  }
  return NextResponse.json({
    message: "Student created successfully",
  });
}
