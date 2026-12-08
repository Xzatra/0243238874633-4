import { z } from "zod";

export const oceanBriefConsent = "I agree to receive The Ocean Brief weekly by email from Global Ocean.";
export const oceanBriefSignupSchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255).transform(value => value.toLowerCase()),
  consent: z.literal(true, { errorMap: () => ({ message: "Please agree to receive The Ocean Brief" }) }),
  source: z.string().max(200).regex(/^\/(?:ocean-brief(?:\/[a-z0-9-]+)?)?$/),
  website: z.string().max(0),
});