import { z } from "zod";

export const leadFormSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{10,15}$/, "Please enter a valid phone number"),
  company_name: z.string().trim().max(150).optional().or(z.literal("")),
  team_size: z.string().min(1, "Please select your team size"),
  workspace_type: z.string().min(1, "Please select a workspace type"),
  preferred_location: z.string().min(1, "Please select a preferred location"),
  budget: z.string().min(1, "Please select a budget range"),
  move_in_date: z.string().optional().or(z.literal("")),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;

export const contactFormSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{10,15}$/, "Please enter a valid phone number"),
  message: z.string().trim().min(10, "Please tell us a bit more (min 10 characters)").max(1000),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const TEAM_SIZE_OPTIONS = ["1-5", "6-10", "11-25", "26-50", "51-100", "100+"];

export const BUDGET_OPTIONS = [
  "Under ₹5,000/seat",
  "₹5,000 - ₹8,000/seat",
  "₹8,000 - ₹12,000/seat",
  "₹12,000 - ₹18,000/seat",
  "Above ₹18,000/seat",
  "Not sure yet",
];
