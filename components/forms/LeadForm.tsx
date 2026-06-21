"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { leadFormSchema, type LeadFormValues, TEAM_SIZE_OPTIONS, BUDGET_OPTIONS } from "@/lib/validations";
import { AREAS } from "@/lib/constants/areas";
import { WORKSPACE_TYPES } from "@/lib/constants/workspace-types";

interface LeadFormProps {
  defaultValues?: Partial<LeadFormValues>;
}

export function LeadForm({ defaultValues }: LeadFormProps) {
  const [submitted, setSubmitted] = React.useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
      company_name: "",
      team_size: "",
      workspace_type: "",
      preferred_location: "",
      budget: "",
      move_in_date: "",
      message: "",
      ...defaultValues,
    },
  });

  async function onSubmit(values: LeadFormValues) {
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Something went wrong. Please try again.");
      }

      setSubmitted(true);
      toast.success("Requirement submitted! Our team will reach out within 24 hours.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to submit. Please try again.");
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-strong flex flex-col items-center rounded-3xl p-10 text-center md:p-16"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h3 className="mt-6 font-display text-2xl font-bold">Requirement received!</h3>
        <p className="mt-3 max-w-md text-muted-foreground">
          Thank you for sharing your requirement. Our workspace consultants are reviewing it now
          and will reach out within 24 hours with a curated shortlist.
        </p>
        <Button className="mt-6" variant="outline" onClick={() => setSubmitted(false)}>
          Submit another requirement
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="glass-strong rounded-3xl p-6 md:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="full_name">Full Name *</Label>
          <Input id="full_name" placeholder="Aditya Sharma" error={!!errors.full_name} {...register("full_name")} />
          {errors.full_name && <p className="text-xs text-destructive">{errors.full_name.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" type="email" placeholder="you@company.com" error={!!errors.email} {...register("email")} />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input id="phone" type="tel" placeholder="+91 98765 43210" error={!!errors.phone} {...register("phone")} />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="company_name">Company Name</Label>
          <Input id="company_name" placeholder="Your company (optional)" {...register("company_name")} />
        </div>

        <div className="space-y-2">
          <Label>Team Size *</Label>
          <Select value={watch("team_size")} onValueChange={(v) => setValue("team_size", v, { shouldValidate: true })}>
            <SelectTrigger error={!!errors.team_size}><SelectValue placeholder="Select team size" /></SelectTrigger>
            <SelectContent>
              {TEAM_SIZE_OPTIONS.map((size) => (
                <SelectItem key={size} value={size}>{size} people</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.team_size && <p className="text-xs text-destructive">{errors.team_size.message}</p>}
        </div>

        <div className="space-y-2">
          <Label>Workspace Type *</Label>
          <Select value={watch("workspace_type")} onValueChange={(v) => setValue("workspace_type", v, { shouldValidate: true })}>
            <SelectTrigger error={!!errors.workspace_type}><SelectValue placeholder="Select workspace type" /></SelectTrigger>
            <SelectContent>
              {WORKSPACE_TYPES.map((type) => (
                <SelectItem key={type.slug} value={type.name}>{type.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.workspace_type && <p className="text-xs text-destructive">{errors.workspace_type.message}</p>}
        </div>

        <div className="space-y-2">
          <Label>Preferred Location *</Label>
          <Select value={watch("preferred_location")} onValueChange={(v) => setValue("preferred_location", v, { shouldValidate: true })}>
            <SelectTrigger error={!!errors.preferred_location}><SelectValue placeholder="Select area" /></SelectTrigger>
            <SelectContent>
              {AREAS.map((area) => (
                <SelectItem key={area.slug} value={area.name}>{area.name}</SelectItem>
              ))}
              <SelectItem value="Not sure / open to suggestions">Not sure / open to suggestions</SelectItem>
            </SelectContent>
          </Select>
          {errors.preferred_location && <p className="text-xs text-destructive">{errors.preferred_location.message}</p>}
        </div>

        <div className="space-y-2">
          <Label>Budget *</Label>
          <Select value={watch("budget")} onValueChange={(v) => setValue("budget", v, { shouldValidate: true })}>
            <SelectTrigger error={!!errors.budget}><SelectValue placeholder="Select budget range" /></SelectTrigger>
            <SelectContent>
              {BUDGET_OPTIONS.map((b) => (
                <SelectItem key={b} value={b}>{b}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.budget && <p className="text-xs text-destructive">{errors.budget.message}</p>}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="move_in_date">Preferred Move-in Date</Label>
          <Input id="move_in_date" type="date" {...register("move_in_date")} />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="message">Additional Requirements</Label>
          <Textarea
            id="message"
            placeholder="Tell us anything else — parking needs, branding requirements, lock-in preferences, etc."
            {...register("message")}
          />
        </div>
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="btn-glow mt-8 w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
          </>
        ) : (
          <>
            Submit Requirement <Send className="h-4 w-4" />
          </>
        )}
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">
        By submitting, you agree to be contacted by our team regarding your workspace requirement.
      </p>
    </form>
  );
}
