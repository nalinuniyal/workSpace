import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE_NAME, isValidAdminSession } from "@/lib/admin-auth";
import { createAdminClient } from "@/lib/supabase/admin";

async function assertAdmin(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return isValidAdminSession(token);
}

export async function PATCH(request: NextRequest) {
  if (!(await assertAdmin(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, status } = await request.json();
    const validStatuses = ["new", "contacted", "qualified", "closed", "lost"];

    if (!id || !validStatuses.includes(status)) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const supabase = createAdminClient();
    const { error } = await supabase.from("leads").update({ status }).eq("id", id);

    if (error) {
      console.error("Lead status update error:", error);
      return NextResponse.json({ error: "Failed to update lead." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin leads PATCH error:", error);
    return NextResponse.json({ error: "Unexpected error." }, { status: 500 });
  }
}
