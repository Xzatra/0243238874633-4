import { useRef } from "react";
import { Camera, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTENT_FILE_ACCEPT } from "@/lib/content-files";

export function ContentFilePicker({ onFiles, disabled = false }: { onFiles: (files: FileList | null) => void; disabled?: boolean }) {
  const files = useRef<HTMLInputElement>(null);
  const camera = useRef<HTMLInputElement>(null);
  return <div className="grid gap-3 border-2 border-dashed border-border bg-card p-4 sm:p-6">
    <div className="grid gap-3 sm:grid-cols-2">
      <Button type="button" disabled={disabled} className="h-auto min-h-12 whitespace-normal bg-brand-red py-3 text-primary-foreground hover:bg-brand-red/90" onClick={() => files.current?.click()}><FolderOpen className="size-5 shrink-0" /> Choose photos or files</Button>
      <Button type="button" disabled={disabled} variant="outline" className="min-h-12" onClick={() => camera.current?.click()}><Camera className="size-5" /> Take a photo</Button>
    </div>
    <p className="text-sm text-muted-foreground">Photos, PDF, Word, video or audio · 200 MB per file</p>
    <input ref={files} aria-label="Choose photos or files" type="file" multiple accept={CONTENT_FILE_ACCEPT} className="sr-only" onChange={e => { onFiles(e.target.files); e.target.value = ""; }} />
    <input ref={camera} aria-label="Take a photo" type="file" accept="image/*" capture="environment" className="sr-only" onChange={e => { onFiles(e.target.files); e.target.value = ""; }} />
  </div>;
}