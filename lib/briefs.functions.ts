import { createServerFn } from "@tanstack/react-start";
import { briefSchema } from "./brief-schema";

export const submitBrief = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => briefSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("project_briefs").insert({
      project_type: data.projectType,
      description: data.description,
      timeline: data.timeline,
      budget: data.budget ?? null,
      location: data.location,
      organisation_type: data.organisationType,
      name: data.name,
      company: data.company,
      email: data.email,
      phone: data.phone || null,
      wants_call: false,
      call_day: null,
      call_window: null,
      call_timezone: null,
    });
    if (error) {
      console.error("brief insert failed", error.message);
      throw new Error("We couldn't send your brief. Please try again.");
    }
    return { ok: true };
  });
