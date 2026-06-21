export type LeadStatus = "new" | "contacted" | "qualified" | "closed" | "lost";

export interface Lead {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  company_name: string | null;
  team_size: string | null;
  workspace_type: string | null;
  preferred_location: string | null;
  budget: string | null;
  move_in_date: string | null;
  message: string | null;
  status: LeadStatus;
  created_at: string;
}

export interface LeadInsert {
  full_name: string;
  email: string;
  phone: string;
  company_name?: string;
  team_size?: string;
  workspace_type?: string;
  preferred_location?: string;
  budget?: string;
  move_in_date?: string;
  message?: string;
}

export interface Area {
  slug: string;
  name: string;
  description: string;
  highlights: string[];
  image: string;
  landmarks: string[];
}

export interface WorkspaceType {
  slug: string;
  name: string;
  description: string;
  icon: string;
  features: string[];
  idealFor: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}
