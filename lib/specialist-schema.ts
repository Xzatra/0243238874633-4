import { z } from "zod";
import { countries } from "./location-suggestions";

export const preferredTimes = ["Morning", "Afternoon"] as const;
export const specialistSchema = z.object({
  name: z.string().trim().min(1, "Your name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255).transform(value => value.toLowerCase()),
  description: z.string().trim().min(1, "Tell us what you would like to discuss").max(1000),
  preferredTime: z.enum(preferredTimes, { message: "Choose morning or afternoon" }),
  country: z.string().trim().refine(value => countries.includes(value), "Choose your country from the list"),
  timeZone: z.string().trim().max(100).optional().default(""),
  website: z.string().max(0).optional(),
}).transform(rest => ({ ...rest, location: rest.timeZone ? `${rest.country} · ${rest.timeZone}` : rest.country }));
