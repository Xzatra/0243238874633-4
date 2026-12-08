import { createServerFn } from "@tanstack/react-start";
import { specialistSchema } from "./specialist-schema";

export const submitSpecialistRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => specialistSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("specialist_requests").insert({
      name: data.name,
      email: data.email,
      description: data.description,
      preferred_time: data.preferredTime,
      location: data.location,
    });
    if (error) {
      if (error.code === "P0001") throw new Error("You have sent several requests recently. Please try again later.");
      throw new Error("We couldn’t send your request. Please try again.");
    }
    return { ok: true };
  });