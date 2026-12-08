import { FileText } from "lucide-react";
export function ContentFilePreview({ url, name, type }: { url: string; name: string; type: string }) {
  if (url && type.startsWith("video/")) return <video src={url} controls playsInline preload="metadata" className="aspect-video w-full object-contain" />;
  if (url && type.startsWith("audio/")) return <audio src={url} controls preload="metadata" className="w-full" />;
  if (url && type.startsWith("image/") && !/hei[cf]/.test(type)) return <img src={url} alt={name} className="aspect-[4/3] w-full object-cover" />;
  return <div className="flex min-h-28 flex-col items-center justify-center gap-2 bg-muted p-4 text-center"><FileText className="size-8 text-brand-red" /><span className="break-all text-sm">{name}</span></div>;
}