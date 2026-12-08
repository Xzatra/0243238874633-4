import { useEffect, useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { articleShareLinks } from "@/lib/article-sharing";

export function ArticleShare({ slug, title }: { slug: string; title: string }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { setUrl(new URL(`/ocean-brief/${slug}`, window.location.origin).href); setCopied(false); setError(""); }, [slug]);
  async function copy() {
    try { await navigator.clipboard.writeText(url); setCopied(true); setError(""); }
    catch { setError("Copy this article link:"); }
  }
  return <section aria-label="Share this brief" className="border-t border-ink/20 py-8">
    <div className="flex flex-wrap items-center justify-between gap-5"><h2 className="flex items-center gap-3 text-xl tracking-normal"><Share2 className="size-5 text-brand-red" />Share this brief</h2>
      <div className="flex flex-wrap gap-2">{articleShareLinks(url, title).map(link => <Button key={link.name} asChild variant="outline" className="rounded-none"><a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${link.name}`}>{link.name}</a></Button>)}<Button variant="outline" onClick={copy} disabled={!url} className="rounded-none">{copied ? <Check /> : <Copy />}{copied ? "Copied" : "Copy link"}</Button></div>
    </div>
    <p role="status" className="mt-3 text-sm text-muted-foreground">{copied ? "Article link copied." : error}</p>
    {error && <input aria-label="Article link" readOnly value={url} onFocus={event => event.currentTarget.select()} className="mt-2 w-full border border-input p-3 text-sm" />}
  </section>;
}