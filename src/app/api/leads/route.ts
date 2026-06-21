import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendLeadNotificationEmail } from "@/lib/resend";
import { leadFormSchema } from "@/lib/validations";

// Basic in-memory rate limiting per IP (resets on cold start — good enough for
// a low-traffic lead form; swap for Upstash/Redis if you need durable limits).
const submissionLog = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;

function isRateLimited(ip: string) {
  const now = Date.now();
  const timestamps = (submissionLog.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  timestamps.push(now);
  submissionLog.set(ip, timestamps);
  return timestamps.length > RATE_LIMIT_MAX;
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Re-validate on the server — never trust client-side validation alone.
    const parsed = leadFormSchema.partial({
      team_size: true,
      workspace_type: true,
      preferred_location: true,
      budget: true,
    }).safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid submission." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const supabase = createAdminClient();

    const { error: dbError } = await supabase.from("leads").insert({
      full_name: data.full_name,
      email: data.email,
      phone: data.phone,
      company_name: data.company_name || null,
      team_size: data.team_size || null,
      workspace_type: data.workspace_type || null,
      preferred_location: data.preferred_location || null,
      budget: data.budget || null,
      move_in_date: data.move_in_date || null,
      message: data.message || null,
      status: "new",
    });

    if (dbError) {
      console.error("Supabase insert error:", dbError);
      return NextResponse.json(
        { error: "Could not save your requirement. Please try again." },
        { status: 500 }
      );
    }

    // Fire-and-forget email notification — don't block the response on it.
    sendLeadNotificationEmail(data).catch((err) =>
      console.error("Lead notification email failed:", err)
    );

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json({ error: "Unexpected server error." }, { status: 500 });
  }
}
