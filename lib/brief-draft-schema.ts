import { z } from "zod";
import { CONTENT_FILE_MAX_BYTES } from "./content-files";

export const ARTICLE_TYPES = [
  { value: "industry-intelligence", label: "Industry Intelligence", hint: "Important developments, industry trends and emerging opportunities." },
  { value: "technical-education", label: "Technical Education", hint: "Explain engineering principles, systems, operational challenges or technical solutions." },
  { value: "expert-perspective", label: "Expert Perspective", hint: "Share an informed opinion or insight from hands-on experience." },
  { value: "technology-innovation", label: "Technology & Innovation", hint: "Explore new technologies and their implications for the industry." },
  { value: "news-regulation", label: "Industry News & Regulation", hint: "Explain significant industry announcements, regulatory developments or changes." },
  { value: "global-ocean-developments", label: "Global Ocean Developments", hint: "Share company news while explaining why the development matters to the wider industry." },
] as const;

export const DEPARTMENTS = [
  "Global Ocean Marine", "Global Ocean Systems", "Finance", "Advanced Systems",
  "Executive Leadership", "Engineering / Technical", "Operations / Projects", "External Industry Contributor", "Other",
] as const;

export const CATEGORIES = [
  "Aquaculture", "Shipbuilding & Vessel Design", "Marine Engineering", "Marine Infrastructure",
  "Oxygen & Aeration", "Air Systems & Power Generation", "Marine Technology & Innovation",
  "Sustainability & Environmental Performance", "Industry Regulations", "Global Markets & Expansion", "Other",
] as const;

export const AUDIENCES = [
  "Aquaculture operators", "Vessel owners and fleet managers", "Naval architects and engineers",
  "Shipyards and manufacturers", "Operations and technical managers", "Procurement and commercial decision-makers",
  "Industry executives", "Government and regulators", "General marine industry professionals",
] as const;

export const PURPOSES = [
  "Explain an industry challenge", "Educate readers on a technical subject", "Explore a new opportunity",
  "Share expert knowledge", "Analyse an industry development", "Challenge a common assumption",
  "Explain the consequences of a decision", "Other",
] as const;

export const WHY_NOW = [
  "Recent industry development", "New technology or innovation", "Changing regulations",
  "Growing operational challenge", "Commercial opportunity", "Important evergreen industry knowledge", "Other",
] as const;

export const PERSPECTIVES = [
  "Personal industry experience", "Technical or engineering expertise", "Observations from a project",
  "Industry research", "Operational experience", "A combination of these",
] as const;

export const SUPPORTS = [
  "Published industry research", "Official regulations or standards", "Technical documentation",
  "First-hand professional expertise", "Project or operational experience", "Industry statistics or reports", "Other",
] as const;

export const WRITING_MODES = [
  { value: "sole", label: "I'm the sole author" },
  { value: "colleague", label: "I'm writing with a colleague" },
  { value: "team", label: "I'm contributing on behalf of a team" },
] as const;

export const CONFIRMATIONS = [
  { key: "original", label: "I confirm this is my original work and Global Ocean has permission to publish it and any included media." },
] as const;

export const MAX_ATTACHMENTS = 8;
export const MAX_ATTACHMENT_BYTES = CONTENT_FILE_MAX_BYTES;
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const FILE_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "audio/mpeg", "audio/mp4", "audio/x-m4a", "audio/wav",
  "video/mp4", "video/quicktime",
] as const;

const text = (min: number, max: number) => z.string().trim().min(min, "Please fill this in").max(max);

export const attachmentSchema = z.object({
  name: z.string().max(200),
  type: z.string().max(100),
  data: z.string().max(Math.ceil(MAX_ATTACHMENT_BYTES * 1.4)).default(""),
  path: z.string().max(300).default(""),
  caption: z.string().trim().max(300).default(""),
  attribution: z.string().trim().max(200).default(""),
  cover: z.boolean().default(false),
});

export const sourceSchema = z.object({
  name: z.string().trim().max(200).default(""),
  url: z.string().trim().max(500).default(""),
  supports: z.string().trim().max(300).default(""),
});

/** Everything a draft can hold. Lenient: drafts may be incomplete while being written. */
export const briefDraftSaveSchema = z.object({
  passcode: z.string().min(1).max(100),
  id: z.string().uuid().optional(),
  contributorName: z.string().trim().max(120).default(""),
  contributorEmail: z.string().trim().max(255).default(""),
  department: z.string().trim().max(120).default(""),
  jobTitle: z.string().trim().max(120).default(""),
  writingMode: z.enum(["sole", "colleague", "team"]).optional(),
  coContributors: z.string().trim().max(300).default(""),
  articleType: z.string().trim().max(60).default(""),
  primaryCategory: z.string().trim().max(120).default(""),
  secondaryCategories: z.array(z.string().trim().max(120)).max(2).default([]),
  audience: z.array(z.string().trim().max(120)).max(AUDIENCES.length).default([]),
  headline: z.string().trim().max(200).default(""),
  purpose: z.string().trim().max(120).default(""),
  learn: z.string().trim().max(1200).default(""),
  whyNow: z.string().trim().max(120).default(""),
  whyNowDetail: z.string().trim().max(1200).default(""),
  perspective: z.string().trim().max(120).default(""),
  perspectiveDetail: z.string().trim().max(1200).default(""),
  body: z.string().trim().max(60000).default(""),
  keyTakeaway: z.string().trim().max(1200).default(""),
  supports: z.array(z.string().trim().max(120)).max(SUPPORTS.length).default([]),
  sourcesList: z.array(sourceSchema).max(20).default([]),
  attachments: z.array(attachmentSchema).max(MAX_ATTACHMENTS).default([]),
  imagePermissions: z.boolean().default(false),
  timeSensitive: z.boolean().default(false),
  eventDate: z.string().trim().max(60).default(""),
  publishDeadline: z.string().trim().max(60).default(""),
  urgencyReason: z.string().trim().max(600).default(""),
  website: z.string().max(0).optional(),
});
export type BriefDraftSaveInput = z.infer<typeof briefDraftSaveSchema>;

/** Minimum length of the full article, in words. */
export const MIN_ARTICLE_WORDS = 100;

export const countWords = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

/** Strict validation applied only when the contributor submits for editorial review. */
export const briefDraftSubmitSchema = briefDraftSaveSchema.extend({
  contributorName: text(2, 120),
  contributorEmail: z.string().trim().email("Enter a valid email").max(255),
  department: text(2, 120),
  primaryCategory: z.string().min(1, "Please choose a category"),
  headline: text(5, 200),
  body: text(1, 60000).refine(v => countWords(v) >= MIN_ARTICLE_WORDS, `The full article needs at least ${MIN_ARTICLE_WORDS} words`),
  confirmations: z.object({
    original: z.literal(true, { message: "Please tick the box to confirm" }),
  }),
});
export type BriefDraftSubmitInput = z.infer<typeof briefDraftSubmitSchema>;

export const DRAFT_STATUSES = {
  draft: "Draft",
  awaiting_marketing: "Awaiting Marketing Review",
  revision_requested: "Revision Requested",
  awaiting_matt: "Awaiting Matt Wiggins Approval",
  approved: "Approved for Publication",
  published: "Published",
} as const;
export type DraftStatus = keyof typeof DRAFT_STATUSES;

export const MATT_EMAIL = "matt@globalocean.com.au";

/** Actions a reviewer can take on an article in the admin panel. */
export const REVIEW_ACTIONS = [
  "request_revision", "approve_marketing", "approve_matt", "request_changes", "publish", "send_feedback",
] as const;
export type ReviewAction = (typeof REVIEW_ACTIONS)[number];

/** Actions whose whole point is a message to the contributor, so the message is mandatory. */
export const FEEDBACK_ACTIONS = ["request_revision", "request_changes", "send_feedback"] as const;

export const briefReviewActionSchema = z.object({
  id: z.string().uuid(),
  action: z.enum(REVIEW_ACTIONS),
  note: z.string().trim().max(2000).default(""),
}).superRefine((v, ctx) => {
  if ((FEEDBACK_ACTIONS as readonly string[]).includes(v.action) && !v.note) {
    ctx.addIssue({ code: "custom", path: ["note"], message: "Please write the feedback the contributor should see." });
  }
});
export type BriefReviewActionInput = z.infer<typeof briefReviewActionSchema>;

