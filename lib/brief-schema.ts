import { z } from "zod";

export const projectTypes = [
  "New vessel / workboat", "Barge / specialist vessel", "Custom vessel design", "Marine infrastructure", "Aquaculture infrastructure",
  "Oxygen / aeration system", "Service and Maintenance", "Air / power / compression", "Other marine project",
] as const;

/** Keep older enquiries readable under the service's current name. */
export const formatProjectType = (value: string) =>
  value === "Engineering" || value === "Service / maintenance" ? "Service and Maintenance" : value;
export const timelines = ["Within 3 months", "3 to 6 months", "6 to 12 months", "12+ months", "Exploring"] as const;
export const budgets = ["Under $250k", "$250k to $1M", "$1M to $5M", "$5M+", "Prefer not to say"] as const;
export const orgTypes = ["Aquaculture operator", "Port or infrastructure", "Offshore", "Government", "Other"] as const;

const text = (max: number, msg: string) => z.string().trim().min(1, msg).max(max);

export const briefSchema = z
  .object({
    projectType: z.enum(projectTypes),
    description: text(2000, "Tell us a little about the project"),
    timeline: z.enum(timelines),
    budget: z.enum(budgets).optional(),
    location: text(200, "Where will it operate?"),
    organisationType: z.enum(orgTypes),
    name: text(100, "Your name is required"),
    company: text(150, "Company is required"),
    email: z.string().trim().email("Enter a valid email").max(255),
    phone: z.string().trim().max(40).optional(),
    website: z.string().max(0).optional(), // honeypot
  });

export type Brief = z.infer<typeof briefSchema>;
