import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/src/lib/supabase/admin";
import { getCurrentUser } from "@/src/lib/auth/getCurrentUser";

export async function POST(req: Request) {
  const currentUser = await getCurrentUser();

  if (!currentUser || currentUser.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await req.json();

  // get last session of a class 
  const { data: lastSession, error: lastSessionError } = await supabaseAdmin
    .from("sessions")
    .select("session_number")
    .eq("class_id", body.class_id)
    .order("session_number", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (lastSessionError) {
    return NextResponse.json(
      { error: lastSessionError.message },
      { status: 500 },
    );
  }

  // next session number
  const nextSessionNumber = (lastSession?.session_number ?? 0) + 1;

  // insert session
  const { data, error } = await supabaseAdmin
    .from("sessions")
    .insert({
      ...body,
      session_number: nextSessionNumber,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
