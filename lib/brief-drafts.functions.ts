import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { contentUploadSchema } from "./content-files";
import {
  briefDraftSaveSchema, briefDraftSubmitSchema, briefReviewActionSchema, MATT_EMAIL,
  type BriefDraftSaveInput, type BriefDraftSubmitInput,
} from "./brief-draft-schema";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

function passcodeOk(code: string) {
  const expected = process.env["EDITORIAL_PASSCODE"];
  return !!expected && code.trim() === expected;
}

const EDITABLE = ["draft", "revision_requested"];

type SavedAttachment = { path: string; name: string; type: string; caption: string; attribution: string; cover: boolean };

async function uploadAttachments(
  supabaseAdmin: Awaited<ReturnType<typeof getAdmin>>,
  folder: string,
  attachments: BriefDraftSaveInput["attachments"],
): Promise<SavedAttachment[]> {
  const saved: SavedAttachment[] = [];
  for (const [i, a] of attachments.entries()) {
    if (a.path) { saved.push({ path: a.path, name: a.name, type: a.type, caption: a.caption, attribution: a.attribution, cover: a.cover }); continue; }
    if (!a.data) continue;
    const bytes = Uint8Array.from(atob(a.data), c => c.charCodeAt(0));
    const ext = (a.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "bin";
    const path = `${folder}/${Date.now()}-${i + 1}.${ext}`;
    const { error } = await supabaseAdmin.storage.from("brief-drafts").upload(path, bytes, { contentType: a.type });
    if (error) { console.error("draft attachment upload failed", error.message); throw new Error("A file couldn't be uploaded. Please try again."); }
    saved.push({ path, name: a.name, type: a.type, caption: a.caption, attribution: a.attribution, cover: a.cover });
  }
  if (saved[0] && !saved.some(a => a.cover)) saved[0].cover = true;
  return saved;
}

async function getAdmin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

export const briefUploadUrl = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contentUploadSchema.parse(d))
  .handler(async ({ data }) => {
    if (!passcodeOk(data.passcode)) throw new Error("That team passcode isn't right.");
    const ext = data.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
    const path = `articles/${crypto.randomUUID()}.${ext}`;
    const admin = await getAdmin();
    const { data: signed, error } = await admin.storage.from("brief-drafts").createSignedUploadUrl(path);
    if (error || !signed) throw new Error("We couldn't start that upload. Please try again.");
    return { path, token: signed.token };
  });

function rowFromInput(data: BriefDraftSaveInput, attachments: SavedAttachment[]) {
  return {
    contributor_name: data.contributorName, contributor_email: data.contributorEmail.toLowerCase(),
    department: data.department || null, job_title: data.jobTitle || null,
    writing_mode: data.writingMode ?? null, co_contributors: data.coContributors || null,
    article_type: data.articleType || null, primary_category: data.primaryCategory || null,
    secondary_categories: data.secondaryCategories, audience: data.audience,
    headline: data.headline || "Untitled draft", deck: data.learn || "Draft in progress",
    purpose: data.purpose || null, learn: data.learn || null,
    why_now: data.whyNow || null, why_now_detail: data.whyNowDetail || null,
    perspective: data.perspective || null, perspective_detail: data.perspectiveDetail || null,
    body: data.body || null, key_takeaway: data.keyTakeaway || null,
    supports: data.supports, sources_list: data.sourcesList.filter(s => s.name || s.url),
    attachments, photos: attachments.filter(a => a.type.startsWith("image/")),
    // Legacy columns kept NOT NULL for pre-rebuild rows; new portal stores the article in body.
    challenge: "", solution: "", takeaway: "",
    time_sensitive: data.timeSensitive, event_date: data.eventDate || null,
    publish_deadline: data.publishDeadline || null, urgency_reason: data.urgencyReason || null,
    updated_at: new Date().toISOString(),
  };
}

export const checkEditorialPasscode = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ passcode: z.string().max(100) }).parse(d))
  .handler(async ({ data }) => ({ ok: passcodeOk(data.passcode) }));

export const saveBriefDraft = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => briefDraftSaveSchema.parse(d))
  .handler(async ({ data }) => {
    if (!passcodeOk(data.passcode)) throw new Error("That team passcode isn't right.");
    if (data.website) return { id: "", reference: "" };
    const supabaseAdmin = await getAdmin();

    if (data.id) {
      const { data: existing } = await supabaseAdmin.from("brief_drafts").select("id, status, contributor_email, attachments").eq("id", data.id).maybeSingle();
      if (!existing || existing.contributor_email !== data.contributorEmail.toLowerCase()) throw new Error("We couldn't find that draft.");
      if (!EDITABLE.includes(existing.status)) throw new Error("This article is already with the reviewers and can't be edited.");
      const folder = (existing.attachments as SavedAttachment[] | null)?.[0]?.path.split("/")[0] ?? crypto.randomUUID();
      const attachments = await uploadAttachments(supabaseAdmin, folder, data.attachments);
      const { error } = await supabaseAdmin.from("brief_drafts").update(rowFromInput(data, attachments)).eq("id", data.id);
      if (error) { console.error("draft update failed", error.message); throw new Error("We couldn't save your draft. Please try again."); }
      return { id: data.id, reference: "" };
    }

    const folder = crypto.randomUUID();
    const attachments = await uploadAttachments(supabaseAdmin, folder, data.attachments);
    const reference = `OB-${Date.now().toString(36).toUpperCase()}`;
    const { data: inserted, error } = await supabaseAdmin.from("brief_drafts")
      .insert({ ...rowFromInput(data, attachments), status: "draft", reference })
      .select("id").single();
    if (error || !inserted) { console.error("draft insert failed", error?.message); throw new Error("We couldn't save your draft. Please try again."); }
    return { id: inserted.id as string, reference };
  });

export const listMyBriefs = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ passcode: z.string().max(100), email: z.string().trim().email().max(255) }).parse(d))
  .handler(async ({ data }) => {
    if (!passcodeOk(data.passcode)) throw new Error("That team passcode isn't right.");
    const supabaseAdmin = await getAdmin();
    const { data: rows, error } = await supabaseAdmin.from("brief_drafts")
      .select("id, headline, status, reference, updated_at, submitted_at, review_notes")
      .eq("contributor_email", data.email.toLowerCase())
      .order("updated_at", { ascending: false });
    if (error) throw new Error("We couldn't load your articles. Please try again.");
    return rows ?? [];
  });

export const getMyBrief = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ passcode: z.string().max(100), email: z.string().trim().email().max(255), id: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    if (!passcodeOk(data.passcode)) throw new Error("That team passcode isn't right.");
    const supabaseAdmin = await getAdmin();
    const { data: row, error } = await supabaseAdmin.from("brief_drafts").select("*").eq("id", data.id).maybeSingle();
    if (error || !row || row.contributor_email !== data.email.toLowerCase()) throw new Error("We couldn't find that draft.");
    if (!EDITABLE.includes(row.status)) throw new Error("This article is with the reviewers and can't be edited right now.");
    return row;
  });

export const submitBriefDraft = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => briefDraftSubmitSchema.parse(d))
  .handler(async ({ data }) => {
    if (!passcodeOk(data.passcode)) throw new Error("That team passcode isn't right.");
    if (data.website) return { ok: true, reference: "" };
    const supabaseAdmin = await getAdmin();

    let id = data.id;
    let version = 1;
    if (id) {
      const { data: existing } = await supabaseAdmin.from("brief_drafts").select("id, status, contributor_email, attachments, version").eq("id", id).maybeSingle();
      if (!existing || existing.contributor_email !== data.contributorEmail.toLowerCase()) throw new Error("We couldn't find that draft.");
      if (!EDITABLE.includes(existing.status)) throw new Error("This article is already with the reviewers and can't be edited.");
      version = (existing.version ?? 1) + (existing.status === "revision_requested" ? 1 : 0);
      const folder = (existing.attachments as SavedAttachment[] | null)?.[0]?.path.split("/")[0] ?? crypto.randomUUID();
      const attachments = await uploadAttachments(supabaseAdmin, folder, data.attachments);
      const { error } = await supabaseAdmin.from("brief_drafts").update({
        ...rowFromInput(data, attachments),
        status: "awaiting_marketing", submitted_at: new Date().toISOString(), version,
        confirmations: data.confirmations,
      }).eq("id", id);
      if (error) throw new Error("We couldn't submit your article. Please try again.");
    } else {
      const folder = crypto.randomUUID();
      const attachments = await uploadAttachments(supabaseAdmin, folder, data.attachments);
      const reference = `OB-${Date.now().toString(36).toUpperCase()}`;
      const { data: inserted, error } = await supabaseAdmin.from("brief_drafts").insert({
        ...rowFromInput(data, attachments), status: "awaiting_marketing",
        submitted_at: new Date().toISOString(), reference, confirmations: data.confirmations,
      }).select("id").single();
      if (error || !inserted) throw new Error("We couldn't submit your article. Please try again.");
      id = inserted.id as string;
    }

    const { data: row } = await supabaseAdmin.from("brief_drafts").select("reference").eq("id", id!).single();
    await supabaseAdmin.from("brief_draft_events").insert({
      draft_id: id, actor_email: data.contributorEmail.toLowerCase(), action: "submitted",
      note: version > 1 ? `Resubmitted after revisions (version ${version})` : "Submitted for editorial review", version,
    });
    return { ok: true, reference: (row?.reference as string) ?? "" };
  });

// Review actions and their mandatory-feedback rule come from the shared schema,
// so the admin panel and the server agree on what a reviewer may submit.
const reviewActionSchema = briefReviewActionSchema;

export const reviewBriefDraft = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => reviewActionSchema.parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: isAdmin } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (!isAdmin) throw new Error("Forbidden");
    const { data: userData } = await supabase.auth.getUser();
    const email = (userData.user?.email ?? "").toLowerCase();

    const { data: draft } = await supabase.from("brief_drafts").select("id, status, version, headline").eq("id", data.id).maybeSingle();
    if (!draft) throw new Error("Article not found.");
    const version = draft.version ?? 1;

    const fail = (m: string) => { throw new Error(m); };
    let next = "";
    let eventAction = "";
    if (data.action === "approve_marketing") {
      if (draft.status !== "awaiting_marketing") fail("This article isn't waiting for marketing review.");
      next = "awaiting_matt"; eventAction = "approved_marketing";
    } else if (data.action === "approve_matt") {
      if (draft.status !== "awaiting_matt") fail("This article isn't waiting for Matt's approval.");
      if (email !== MATT_EMAIL) fail("Only Matt Wiggins can give final approval.");
      next = "approved"; eventAction = "approved_matt";
    } else if (data.action === "request_revision") {
      if (draft.status !== "awaiting_marketing") fail("Revisions can only be requested while the article is in marketing review.");
      if (!data.note) fail("Please tell the contributor what needs to change.");
      next = "revision_requested"; eventAction = "revision_requested";
    } else if (data.action === "request_changes") {
      if (draft.status !== "awaiting_matt") fail("Changes can only be requested while the article is waiting for Matt.");
      if (email !== MATT_EMAIL) fail("Only Matt Wiggins can request changes at this stage.");
      if (!data.note) fail("Please note what needs to change.");
      next = "revision_requested"; eventAction = "changes_requested_matt";
    } else if (data.action === "send_feedback") {
      if (!data.note) fail("Please write the feedback you want the contributor to see.");
      next = draft.status; eventAction = "feedback_sent";
    } else {
      if (draft.status !== "approved") fail("An article can only be marked published after both approvals.");
      next = "published"; eventAction = "published";
    }

    const { error } = await supabase.from("brief_drafts")
      .update({ status: next, review_notes: data.note || null, updated_at: new Date().toISOString() })
      .eq("id", data.id).eq("status", draft.status);
    if (error) fail("We couldn't save that decision. Please try again.");
    await supabase.from("brief_draft_events").insert({
      draft_id: data.id, actor_email: email, action: eventAction, note: data.note || null, version,
    });
    return { ok: true, status: next };
  });
