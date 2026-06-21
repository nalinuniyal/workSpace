"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, MapPin, Building, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AREAS } from "@/lib/constants/areas";
import { WORKSPACE_TYPES } from "@/lib/constants/workspace-types";
import { TEAM_SIZE_OPTIONS } from "@/lib/validations";

export function SearchWidget() {
  const router = useRouter();
  const [location, setLocation] = React.useState("");
  const [workspaceType, setWorkspaceType] = React.useState("");
  const [teamSize, setTeamSize] = React.useState("");

  function handleSearch() {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (workspaceType) params.set("type", workspaceType);
    if (teamSize) params.set("team", teamSize);
    router.push(`/get-quote?${params.toString()}`);
  }

  return (
    <section className="relative -mt-6 md:-mt-10">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-strong mx-auto max-w-5xl rounded-3xl p-4 md:p-6"
        >
          <div className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto] md:gap-4">
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" /> Preferred Location
              </label>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger><SelectValue placeholder="Any area in Jaipur" /></SelectTrigger>
                <SelectContent>
                  {AREAS.map((area) => (
                    <SelectItem key={area.slug} value={area.name}>{area.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Building className="h-3.5 w-3.5" /> Workspace Type
              </label>
              <Select value={workspaceType} onValueChange={setWorkspaceType}>
                <SelectTrigger><SelectValue placeholder="Any type" /></SelectTrigger>
                <SelectContent>
                  {WORKSPACE_TYPES.map((type) => (
                    <SelectItem key={type.slug} value={type.name}>{type.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Users className="h-3.5 w-3.5" /> Team Size
              </label>
              <Select value={teamSize} onValueChange={setTeamSize}>
                <SelectTrigger><SelectValue placeholder="Select size" /></SelectTrigger>
                <SelectContent>
                  {TEAM_SIZE_OPTIONS.map((size) => (
                    <SelectItem key={size} value={size}>{size} people</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button onClick={handleSearch} size="lg" className="btn-glow w-full md:w-auto">
                <Search className="h-4 w-4" /> Find Workspace
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
