import { z } from "zod";

export const CONTENT_FILE_MAX_BYTES = 200 * 1024 * 1024;
const extensions: Record<string, string> = {
  jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", heic: "image/heic", heif: "image/heif",
  pdf: "application/pdf", doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  mp4: "video/mp4", mov: "video/quicktime", webm: "video/webm", m4v: "video/x-m4v",
  mp3: "audio/mpeg", m4a: "audio/mp4", wav: "audio/wav", ogg: "audio/ogg",
};
export const CONTENT_FILE_ACCEPT = Object.keys(extensions).map(ext => `.${ext}`).join(",");
export function contentFileType(name: string, type: string) {
  const expected = extensions[name.split(".").pop()?.toLowerCase() ?? ""];
  if (!expected) return "";
  return !type || type === "application/octet-stream" ? expected : (Object.values(extensions).includes(type) || type === "audio/x-m4a" || type === "audio/x-wav" ? type : "");
}
export const contentUploadSchema = z.object({
  passcode: z.string().max(100), name: z.string().min(1).max(200), type: z.string().max(120),
  size: z.number().int().positive().max(CONTENT_FILE_MAX_BYTES, "Files must be 200 MB or smaller"),
}).refine(d => !!contentFileType(d.name, d.type), "Choose a photo, PDF, Word document, audio or video file");