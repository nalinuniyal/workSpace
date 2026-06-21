import { Resend } from "resend";
import type { LeadInsert } from "@/types";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

/**
 * Sends a notification email to the admin whenever a new lead is created.
 * Fails silently (logs only) so a Resend outage never blocks lead submission.
 */
export async function sendLeadNotificationEmail(lead: LeadInsert) {
  if (!resend) {
    console.warn("RESEND_API_KEY not configured — skipping email notification.");
    return { success: false, skipped: true };
  }

  const adminEmail = process.env.ADMIN_EMAIL || "admin@workspacejaipur.com";
  const fromEmail = process.env.EMAIL_FROM || "Workspace Jaipur <onboarding@resend.dev>";

  try {
    await resend.emails.send({
      from: fromEmail,
      to: adminEmail,
      subject: `New Lead: ${lead.full_name} — ${lead.workspace_type || "Workspace"} in ${lead.preferred_location || "Jaipur"}`,
      html: buildLeadEmailHtml(lead),
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to send lead notification email:", error);
    return { success: false, error };
  }
}

function buildLeadEmailHtml(lead: LeadInsert) {
  const row = (label: string, value?: string) =>
    value
      ? `<tr><td style="padding:8px 12px;color:#6b7280;font-size:13px;">${label}</td><td style="padding:8px 12px;font-size:14px;color:#111827;font-weight:600;">${escapeHtml(value)}</td></tr>`
      : "";

  return `
  <div style="font-family: -apple-system, Segoe UI, Roboto, sans-serif; max-width: 560px; margin: 0 auto;">
    <div style="background: linear-gradient(135deg, #4F46E5, #8B5CF6, #06B6D4); padding: 24px; border-radius: 16px 16px 0 0;">
      <h2 style="color: #fff; margin: 0; font-size: 18px;">New Workspace Lead Received</h2>
    </div>
    <table style="width:100%; border-collapse: collapse; background:#f9fafb; border-radius: 0 0 16px 16px;">
      ${row("Full Name", lead.full_name)}
      ${row("Email", lead.email)}
      ${row("Phone", lead.phone)}
      ${row("Company", lead.company_name)}
      ${row("Team Size", lead.team_size)}
      ${row("Workspace Type", lead.workspace_type)}
      ${row("Preferred Location", lead.preferred_location)}
      ${row("Budget", lead.budget)}
      ${row("Move-in Date", lead.move_in_date)}
      ${row("Message", lead.message)}
    </table>
    <p style="color:#9ca3af; font-size:12px; margin-top:16px;">Log in to the admin dashboard to manage this lead.</p>
  </div>`;
}

function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
