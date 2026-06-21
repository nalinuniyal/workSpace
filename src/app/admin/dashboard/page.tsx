import type { Metadata } from "next";
import { createAdminClient } from "@/lib/supabase/admin";
import { LeadsTable } from "@/components/admin/LeadsTable";
import type { Lead } from "@/types";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch leads:", error);
  }

  return (
    <div className="min-h-screen bg-muted/20 px-4 py-10 md:px-8">
      <div className="mx-auto max-w-7xl">
        <LeadsTable initialLeads={(data as Lead[]) || []} />
      </div>
    </div>
  );
}
