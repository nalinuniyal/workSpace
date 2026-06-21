"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Download, LogOut, Search, Phone, Mail, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { formatDate, toCSV, cn } from "@/lib/utils";
import type { Lead, LeadStatus } from "@/types";

const STATUS_OPTIONS: LeadStatus[] = ["new", "contacted", "qualified", "closed", "lost"];

const STATUS_STYLES: Record<LeadStatus, string> = {
  new: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  contacted: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  qualified: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  closed: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  lost: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

interface LeadsTableProps {
  initialLeads: Lead[];
}

export function LeadsTable({ initialLeads }: LeadsTableProps) {
  const router = useRouter();
  const [leads, setLeads] = React.useState(initialLeads);
  const [query, setQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string>("all");
  const [locationFilter, setLocationFilter] = React.useState<string>("all");
  const [updatingId, setUpdatingId] = React.useState<string | null>(null);

  const locations = React.useMemo(
    () => Array.from(new Set(leads.map((l) => l.preferred_location).filter(Boolean))) as string[],
    [leads]
  );

  const filtered = React.useMemo(() => {
    return leads.filter((lead) => {
      const matchesQuery =
        !query ||
        [lead.full_name, lead.email, lead.phone, lead.company_name]
          .filter(Boolean)
          .some((field) => field!.toLowerCase().includes(query.toLowerCase()));
      const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
      const matchesLocation = locationFilter === "all" || lead.preferred_location === locationFilter;
      return matchesQuery && matchesStatus && matchesLocation;
    });
  }, [leads, query, statusFilter, locationFilter]);

  async function updateStatus(id: string, status: LeadStatus) {
    setUpdatingId(id);
    const previous = leads;
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));

    try {
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      toast.success("Lead status updated");
    } catch {
      setLeads(previous);
      toast.error("Could not update status. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  }

  function handleExportCSV() {
    const csv = toCSV(
      filtered.map((l) => ({
        Name: l.full_name,
        Email: l.email,
        Phone: l.phone,
        Company: l.company_name || "",
        "Team Size": l.team_size || "",
        "Workspace Type": l.workspace_type || "",
        Location: l.preferred_location || "",
        Budget: l.budget || "",
        "Move-in Date": l.move_in_date || "",
        Message: l.message || "",
        Status: l.status,
        "Created At": l.created_at,
      }))
    );
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `workspace-jaipur-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filtered.length} leads to CSV`);
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold md:text-3xl">Leads Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {leads.length} total leads &middot; {filtered.length} matching filters
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => router.refresh()}>
            <RefreshCw className="h-4 w-4" /> Refresh
          </Button>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4" /> Logout
          </Button>
        </div>
      </div>

      <div className="glass mt-6 flex flex-col gap-3 rounded-2xl p-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, email, phone, or company..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="md:w-44"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {STATUS_OPTIONS.map((s) => (
              <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={locationFilter} onValueChange={setLocationFilter}>
          <SelectTrigger className="md:w-48"><SelectValue placeholder="Location" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            {locations.map((loc) => (
              <SelectItem key={loc} value={loc}>{loc}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button onClick={handleExportCSV} className="shrink-0">
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      </div>

      <div className="glass mt-6 overflow-hidden rounded-2xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Lead</TableHead>
              <TableHead>Requirement</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-12 text-center text-muted-foreground">
                  No leads match your filters.
                </TableCell>
              </TableRow>
            )}
            {filtered.map((lead, i) => (
              <motion.tr
                key={lead.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.02, 0.3) }}
                className="border-b border-border/60 transition-colors hover:bg-muted/50"
              >
                <TableCell>
                  <div className="font-medium">{lead.full_name}</div>
                  {lead.company_name && (
                    <div className="text-xs text-muted-foreground">{lead.company_name}</div>
                  )}
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                    <a href={`mailto:${lead.email}`} className="flex items-center gap-1 hover:text-primary">
                      <Mail className="h-3 w-3" /> {lead.email}
                    </a>
                    <a href={`tel:${lead.phone}`} className="flex items-center gap-1 hover:text-primary">
                      <Phone className="h-3 w-3" /> {lead.phone}
                    </a>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">{lead.workspace_type || "—"}</div>
                  <div className="text-xs text-muted-foreground">
                    {lead.preferred_location || "—"} &middot; {lead.team_size || "—"}
                  </div>
                </TableCell>
                <TableCell className="text-sm">{lead.budget || "—"}</TableCell>
                <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                  {formatDate(lead.created_at)}
                </TableCell>
                <TableCell>
                  <Select
                    value={lead.status}
                    onValueChange={(v) => updateStatus(lead.id, v as LeadStatus)}
                    disabled={updatingId === lead.id}
                  >
                    <SelectTrigger
                      className={cn("h-8 w-32 border-0 text-xs font-semibold capitalize", STATUS_STYLES[lead.status])}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {STATUS_OPTIONS.map((s) => (
                        <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
