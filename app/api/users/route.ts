import { getCurrentUser } from "@/src/lib/auth/getCurrentUser";
import { supabaseAdmin } from "@/src/lib/supabase/admin";
import { NextResponse } from "next/server";



export async function POST(req: Request) {
  try {
    // 1) چک کردن دسترسی
    const currentUser = await getCurrentUser();

    if (!currentUser || currentUser.role !== "admin") {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 403,
        },
      );
    }

    // 2) گرفتن اطلاعات فرم
    const { first_name, last_name, email, password, role } = await req.json();

    // 3) ساخت کاربر در Auth
    const { data: authData, error: authError } =
      await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });

    if (authError) {
      throw authError;
    }

    const user = authData.user;

    if (!user) {
      throw new Error("User creation failed");
    }

    // 4) ساخت Profile
    const { data: profile, error: profileError } = await supabaseAdmin
      .from("profiles")
      .insert({
        id: user.id,
        first_name,
        last_name,
        role,
        is_active: true,
      })
      .select()
      .single();

    if (profileError) {
      throw profileError;
    }

    return NextResponse.json({
      message: "User created successfully",
      user: profile,
    });
  } catch (error: any) {
    console.error("CREATE USER ERROR:", error);

    return NextResponse.json(
      {
        error: error.message ?? "Server error",
      },
      {
        status: 500,
      },
    );
  }
}