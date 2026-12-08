import { z } from "zod";
import { CONTENT_FILE_MAX_BYTES } from "./content-files";

export const SOCIAL_DEPARTMENTS = [
  "Global Ocean Marine", "Global Ocean Systems", "Finance", "Advanced Systems",
  "Executive Leadership", "Engineering / Technical", "Operations / Projects", "Other",
] as const;

export const SOCIAL_TYPES = [
  { value: "Meeting or Industry Visit", hint: "Client meetings, partner visits, industry leaders, conferences and important discussions." },
  { value: "Project Update", hint: "Vessel construction, installations, engineering work and progress updates." },
  { value: "Project Completion or Delivery", hint: "Completed work, major milestones, launches and handovers." },
  { value: "People & Team", hint: "Team achievements, employee introductions and behind the scenes moments." },
  { value: "Equipment & Technology", hint: "New systems, innovations, installations or product highlights." },
  { value: "Industry Insight", hint: "Interesting observations, technical knowledge or something worth teaching." },
  { value: "Company News", hint: "Partnerships, regional expansion, announcements and achievements." },
  { value: "Other", hint: "Something else worth sharing." },
] as const;

/** One or two short prompts shown after the contributor picks a story type. */
export const SOCIAL_TYPE_PROMPTS: Record<string, [string, string?]> = {
  "Meeting or Industry Visit": ["Who attended, and which organisations were represented?", "What was discussed, and why was the meeting important?"],
  "Project Update": ["What project is it, and what stage is it at?", "Is the client or project name approved for public use?"],
  "People & Team": ["Who is featured, and what's their role?", "What should people know about them?"],
  "Equipment & Technology": ["What equipment or system is it, and what does it do?", "Why is it important, and what's the benefit to the operator?"],
};

export const SOCIAL_PLATFORMS = [
  "Let Marketing decide", "LinkedIn", "Instagram / Facebook", "Both LinkedIn and Instagram / Facebook",
] as const;

export const SOCIAL_SIGNIFICANCE = [
  "Important industry relationship", "New business opportunity", "Project progress", "Significant achievement",
  "Technical innovation", "Industry collaboration", "Team recognition", "Valuable industry insight", "Other",
] as const;

export const SOCIAL_POSITIONS = [
  "Left", "Middle", "Right", "Far left", "Far right", "Second from left", "Second from right", "Front", "Back", "Other / Describe",
] as const;

export const SOCIAL_AFFILIATIONS = [
  "Global Ocean team member", "Client", "Industry partner", "Supplier", "Industry representative", "Other",
] as const;

export const SOCIAL_PERMISSIONS = [
  { value: "cleared", label: "Yes, this is cleared for publication." },
  { value: "not_sure", label: "I'm not sure. Marketing should confirm." },
  { value: "not_yet", label: "Not yet. This is confidential or embargoed." },
] as const;

export const SOCIAL_STATUSES = {
  draft: "Draft",
  new: "New submission",
  needs_info: "Needs more information",
  permission_review: "Permission review required",
  in_preparation: "In content preparation",
  ready_for_review: "Ready for review",
  approved: "Approved",
  scheduled: "Scheduled",
  published: "Published",
  not_selected: "Not selected",
} as const;
export type SocialStatus = keyof typeof SOCIAL_STATUSES;

export const SOCIAL_MAX_FILES = 12;
export const SOCIAL_MAX_BYTES = CONTENT_FILE_MAX_BYTES;
export const SOCIAL_MAX_PEOPLE = 20;

export const socialMediaSchema = z.object({
  path: z.string().max(300), name: z.string().max(200), type: z.string().max(120),
});

export const socialPersonSchema = z.object({
  name: z.string().trim().min(1, "Add their name").max(120),
  title: z.string().max(120).default(""),
  titleUnknown: z.boolean().default(false),
  company: z.string().max(160).default(""),
  position: z.string().max(40).default(""),
  affiliation: z.string().max(60).default(""),
  /** Media paths this person appears in; empty means all photos. */
  photos: z.array(z.string().max(300)).max(SOCIAL_MAX_FILES).default([]),
});
export type SocialPerson = z.infer<typeof socialPersonSchema>;

export const socialSaveSchema = z.object({
  passcode: z.string().max(100),
  id: z.string().uuid().optional(),
  contributorName: z.string().trim().min(1, "Add your name").max(120),
  contributorEmail: z.string().trim().email("Add a valid email").max(255),
  department: z.string().max(80).default(""),
  contentType: z.string().max(80).default(""),
  categoryAnswers: z.record(z.string(), z.string().max(1000)).default({}),
  story: z.string().max(5000).default(""),
  captionMeta: z.string().max(3000).default(""),
  captionLinkedin: z.string().max(3000).default(""),
  significance: z.string().max(80).default(""),
  significanceNote: z.string().max(2000).default(""),
  extraContext: z.string().max(2000).default(""),
  confirmBeforePublish: z.boolean().default(false),
  platforms: z.array(z.string().max(60)).max(1).default(["Let Marketing decide"]),
  media: z.array(socialMediaSchema).max(SOCIAL_MAX_FILES).default([]),
  people: z.array(socialPersonSchema).max(SOCIAL_MAX_PEOPLE).default([]),
  noPeople: z.boolean().default(false),
  eventDate: z.string().max(60).default(""),
  location: z.string().max(160).default(""),
  permissionStatus: z.string().max(20).default(""),
});
export type SocialSaveInput = z.infer<typeof socialSaveSchema>;

export const socialSubmitSchema = socialSaveSchema.superRefine((d, ctx) => {
  const need = (ok: boolean, path: string, message: string) => { if (!ok) ctx.addIssue({ code: "custom", path: [path], message }); };
  need(!!d.department, "department", "Choose your division");
  need(!!d.contentType, "contentType", "Choose what's the story");
  need(d.story.trim().length >= 20, "story", "Tell us a little more about what happened");
  need(d.captionMeta.trim().length >= 20 || d.captionLinkedin.trim().length >= 20, "caption", "Write your caption for at least one platform");
  need(!!d.significance, "significance", "Choose what makes this worth sharing");
  need(d.significanceNote.trim().length >= 10, "significanceNote", "Tell us why it matters");
  need(!d.media.some(m => /^(image|video)\//.test(m.type)) || d.noPeople || d.people.length > 0, "people", "Add the people in the photo, or tick \"No people to identify\"");
  need(!!d.permissionStatus, "permissionStatus", "Tell us if this is ready to share");
});
