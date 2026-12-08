import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type SiteMember = { id: string; name: string; role: string; brief: string | null; portrait: string | null; leadership: boolean };

/** Team members ticked "Show on website" in the admin Team Register (leadership excluded). */
export const listSiteTeam = createServerFn({ method: "GET" }).handler(async (): Promise<SiteMember[]> => {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const sb = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const h = new Headers(init?.headers);
      if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
      h.set("apikey", key);
      return fetch(input, { ...init, headers: h });
    } },
  });
  const { data, error } = await sb.from("team_members")
    .select("id, first_name, last_name, known_by, title, brief, photo_url, sort_order, is_leadership")
    .order("sort_order").order("last_name");
  if (error) throw new Error(error.message);
  const browserBase = process.env["VITE_SUPABASE_URL"] || process.env["SUPABASE_URL"]!;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return Promise.all((data ?? []).map(async (m) => {
    let portrait = m.photo_url;
    if (portrait?.startsWith("team-photos/")) {
      const s = await supabaseAdmin.storage.from("team-photos").createSignedUrl(portrait.slice(12), 60 * 60 * 24);
      portrait = s.data?.signedUrl ? s.data.signedUrl.replace(process.env["SUPABASE_URL"]!, browserBase) : null;
    }
    return { id: m.id, name: `${m.first_name} ${m.last_name}`, role: m.title, brief: m.brief, portrait, leadership: m.is_leadership };
  }));
});
