import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { contentUploadSchema } from "./content-files";
import { socialSaveSchema, socialSubmitSchema, SOCIAL_STATUSES, type SocialSaveInput } from "./social-schema";
import type { Database } from "@/integrations/supabase/types";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

function passcodeOk(code: string) {
  const expected = process.env["EDITORIAL_PASSCODE"];
  return !!expected && code.trim() === expected;
}
async function getAdmin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}
const EDITABLE = ["draft", "needs_info"];

function row(d: SocialSaveInput) {
  const cleared = d.permissionStatus === "cleared";
  return {
    contributor_name: d.contributorName, contributor_email: d.contributorEmail.toLowerCase(),
    department: d.department || null, content_type: d.contentType || null,
    category_answers: d.categoryAnswers,
    story: d.story || null, caption_meta: d.captionMeta || null, caption_linkedin: d.captionLinkedin || null, importance: d.significanceNote || null,
    significance: d.significance || null, significance_note: d.significanceNote || null,
    extra_context: d.extraContext || null, confirm_before_publish: d.confirmBeforePublish,
    platforms: d.platforms.length ? d.platforms : ["Let Marketing decide"],
    media: d.media.filter(m => m.path.startsWith("social/")),
    people: d.noPeople ? [] : d.people,
    event_date: d.eventDate || null, location: d.location || null,
    permission_status: d.permissionStatus || null,
    permission_confirmed: cleared, permission_review: !!d.permissionStatus && !cleared,
    updated_at: new Date().toISOString(),
  };
}

/** Issues a one-time direct upload URL so large photos and videos skip the server. */
export const socialUploadUrl = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contentUploadSchema.parse(d))
  .handler(async ({ data }) => {
    if (!passcodeOk(data.passcode)) throw new Error("That team passcode isn't right.");
    const ext = (data.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "bin";
    const path = `social/${crypto.randomUUID()}.${ext}`;
    const admin = await getAdmin();
    const { data: signed, error } = await admin.storage.from("brief-drafts").createSignedUploadUrl(path);
    if (error || !signed) { console.error("social upload url failed", error?.message); throw new Error("We couldn't start that upload."); }
    return { path, token: signed.token };
  });

async function upsert(d: SocialSaveInput, status: "draft" | "new" | "permission_review") {
  const admin = await getAdmin();
  const now = new Date().toISOString();
  const extra = status === "draft" ? {} : { submitted_at: now, contributor_feedback: null };
  if (d.id) {
    const { data: existing } = await admin.from("social_submissions").select("id, status, contributor_email, reference").eq("id", d.id).maybeSingle();
    if (!existing || existing.contributor_email !== d.contributorEmail.toLowerCase()) throw new Error("We couldn't find that submission.");
    if (!EDITABLE.includes(existing.status)) throw new Error("Marketing already has this one and it can't be edited.");
    const { error } = await admin.from("social_submissions").update({ ...row(d), status, ...extra }).eq("id", d.id);
    if (error) { console.error("social update failed", error.message); throw new Error("We couldn't save that. Please try again."); }
    return { id: d.id, reference: existing.reference ?? "" };
  }
  const reference = `SM-${Date.now().toString(36).toUpperCase()}`;
  const { data: ins, error } = await admin.from("social_submissions").insert({ ...row(d), status, reference, ...extra }).select("id").single();
  if (error || !ins) { console.error("social insert failed", error?.message); throw new Error("We couldn't save that. Please try again."); }
  return { id: ins.id as string, reference };
}

export const saveSocialDraft = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => socialSaveSchema.parse(d))
  .handler(async ({ data }) => {
    if (!passcodeOk(data.passcode)) throw new Error("That team passcode isn't right.");
    return upsert(data, "draft");
  });

export const submitSocial = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => socialSubmitSchema.parse(d))
  .handler(async ({ data }) => {
    if (!passcodeOk(data.passcode)) throw new Error("That team passcode isn't right.");
    if (!data.media.length && data.story.trim().length < 40) throw new Error("Add a photo or video, or describe the update in a bit more detail.");
    return upsert(data, data.permissionStatus === "cleared" ? "new" : "permission_review");
  });

export const listMySubmissions = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ passcode: z.string().max(100), email: z.string().trim().email().max(255) }).parse(d))
  .handler(async ({ data }) => {
    if (!passcodeOk(data.passcode)) throw new Error("That team passcode isn't right.");
    const admin = await getAdmin();
    const email = data.email.toLowerCase();
    const [b, s] = await Promise.all([
      admin.from("brief_drafts").select("id, headline, status, reference, updated_at, submitted_at, review_notes").eq("contributor_email", email).order("updated_at", { ascending: false }),
      admin.from("social_submissions").select("id, content_type, story, status, reference, updated_at, submitted_at, contributor_feedback").eq("contributor_email", email).order("updated_at", { ascending: false }),
    ]);
    if (b.error || s.error) throw new Error("We couldn't load your submissions. Please try again.");
    return { briefs: b.data ?? [], social: s.data ?? [] };
  });

export const getMySocial = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ passcode: z.string().max(100), email: z.string().trim().email().max(255), id: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    if (!passcodeOk(data.passcode)) throw new Error("That team passcode isn't right.");
    const admin = await getAdmin();
    const { data: r } = await admin.from("social_submissions").select("*").eq("id", data.id).maybeSingle();
    if (!r || r.contributor_email !== data.email.toLowerCase()) throw new Error("We couldn't find that submission.");
    return r;
  });

const statusKeys = Object.keys(SOCIAL_STATUSES) as [string, ...string[]];
export const updateSocial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({
    id: z.string().uuid(),
    status: z.enum(statusKeys).optional(),
    contributorFeedback: z.string().max(2000).optional(),
    internalNotes: z.string().max(5000).optional(),
    captionMeta: z.string().max(2200).optional(),
    captionLinkedin: z.string().max(3000).optional(),
    finalPlatforms: z.array(z.string().max(40)).max(3).optional(),
    selectedMedia: z.array(z.string().max(300)).max(20).optional(),
    scheduledFor: z.string().max(60).optional(),
  }).parse(d))
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (!isAdmin) throw new Error("Only the content team can do that.");
    if (data.status === "needs_info" && !data.contributorFeedback?.trim()) throw new Error("Tell the contributor what information you need.");
    const patch: Database["public"]["Tables"]["social_submissions"]["Update"] = { updated_at: new Date().toISOString() };
    if (data.status) patch.status = data.status;
    if (data.status === "published") patch.published_at = new Date().toISOString();
    if (data.contributorFeedback !== undefined) patch.contributor_feedback = data.contributorFeedback || null;
    if (data.internalNotes !== undefined) patch.internal_notes = data.internalNotes || null;
    if (data.captionMeta !== undefined) patch.caption_meta = data.captionMeta || null;
    if (data.captionLinkedin !== undefined) patch.caption_linkedin = data.captionLinkedin || null;
    if (data.finalPlatforms) patch.final_platforms = data.finalPlatforms;
    if (data.selectedMedia) patch.selected_media = data.selectedMedia;
    if (data.scheduledFor !== undefined) patch.scheduled_for = data.scheduledFor || null;
    const { error } = await context.supabase.from("social_submissions").update(patch).eq("id", data.id);
    if (error) { console.error("social admin update failed", error.message); throw new Error("Couldn't save. Please try again."); }
    return { ok: true };
  });
