/** Minimal markdown renderer for Ocean Brief article drafts (headings, bold, italic, lists, links). */
export function renderBriefMarkdown(md: string): string {
  const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const inline = (t: string) => esc(t)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer" class="underline">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  const blocks: string[] = [];
  let list: string[] = [];
  const flush = () => { if (list.length) { blocks.push(`<ul class="my-3 list-disc pl-6">${list.map(i => `<li>${inline(i)}</li>`).join("")}</ul>`); list = []; } };
  for (const raw of md.split("\n")) {
    const line = raw.trim();
    if (line.startsWith("## ")) { flush(); blocks.push(`<h3 class="mt-6 font-display text-2xl">${inline(line.slice(3))}</h3>`); }
    else if (line.startsWith("- ")) { list.push(line.slice(2)); }
    else if (line === "") { flush(); }
    else { flush(); blocks.push(`<p class="my-3 leading-relaxed">${inline(line)}</p>`); }
  }
  flush();
  return blocks.join("");
}
