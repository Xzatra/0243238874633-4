import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { oceanBriefConsent, oceanBriefSignupSchema } from "./ocean-brief-signup-schema";

export const subscribeToOceanBrief = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => oceanBriefSignupSchema.parse(input))
  .handler(async ({ data }) => {
    const request = getRequest();
    const address = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`ocean-brief:${address}`));
    const rateKey = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.rpc("capture_ocean_brief_subscriber", {
      p_name: data.name, p_email: data.email, p_source: data.source,
      p_consent_text: oceanBriefConsent, p_rate_key: rateKey,
    });
    if (error) throw new Error(error.code === "P0001" ? "Several sign-ups were received recently. Please try again later." : "Your sign-up could not be saved. Please try again.");
    return { ok: true };
  });