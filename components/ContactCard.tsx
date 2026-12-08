import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Phone } from "lucide-react";
import type { Contact } from "@/lib/contacts";

const initials = (n: string) => n.split(" ").filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");

export function ContactCard({ c }: { c: Contact }) {
  return <li className="group flex flex-col border border-ink/10 bg-surface-white transition-shadow hover:shadow-xl">
    <div className="relative aspect-[4/3] overflow-hidden bg-ink">
      {c.portrait
        ? <img src={c.portrait} alt={c.name} loading="lazy" className="h-full w-full object-cover object-top grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
        : <div className="flex h-full items-center justify-center font-display text-5xl text-ink-foreground/40">{initials(c.name)}</div>}
      <span className="absolute inset-x-0 bottom-0 h-1 bg-[var(--service,var(--brand-red))]" />
    </div>
    <div className="flex flex-1 flex-col p-6">
      <h3 className="text-xl">{c.name}</h3>
      <p className="mt-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--service-text,var(--brand-red))]">{c.role}</p>
      {c.region && <p className="mt-1 text-sm text-ink/60">{c.region}</p>}
      <div className="mt-auto space-y-2 border-t border-ink/10 pt-5 text-sm">
        {c.enquiryOnly ? <Link to="/talk-to-a-specialist" className="inline-flex items-center gap-2 font-semibold text-[var(--service-text,var(--brand-red))] hover:underline">Contact {c.name.split(" ")[0]}<ArrowRight className="size-4" /></Link> : <>
        {c.phone && <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-[var(--service-text,var(--brand-red))]"><Phone className="size-4 shrink-0 opacity-60" />{c.phone}</a>}
        {c.email
          ? <a href={`mailto:${c.email}`} className="flex items-center gap-3 break-all hover:text-[var(--service-text,var(--brand-red))]"><Mail className="size-4 shrink-0 opacity-60" />{c.email}</a>
          : <p className="flex items-center gap-3 text-ink/50"><Mail className="size-4 shrink-0 opacity-60" />Email TBD</p>}
        </>}
      </div>
    </div>
  </li>;
}
