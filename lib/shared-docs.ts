export const DOC_CATEGORIES = ["General", "Brand & Guidelines", "Content & Editorial", "Operations", "Templates"] as const;

export type DocKind = "Doc" | "Sheet" | "Slides" | "Form" | "Drive" | "Canva";

/** Only https Google Docs/Drive or Canva links are accepted. */
export function isGoogleDocUrl(url: string): boolean {
  try {
    const u = new URL(url.trim());
    return (
      u.protocol === "https:" &&
      ["docs.google.com", "drive.google.com", "canva.link", "www.canva.com"].includes(u.hostname)
    );
  } catch {
    return false;
  }
}

export function docKind(url: string): DocKind {
  if (url.includes("canva.")) return "Canva";
  if (url.includes("/spreadsheets/")) return "Sheet";
  if (url.includes("/presentation/")) return "Slides";
  if (url.includes("/forms/")) return "Form";
  if (url.includes("/document/")) return "Doc";
  return "Drive";
}
