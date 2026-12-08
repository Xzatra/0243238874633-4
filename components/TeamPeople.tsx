import { Link } from "@tanstack/react-router";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import workboat from "@/assets/workboat.jpg";
const wrap = "mx-auto max-w-7xl px-6 lg:px-10";
import { ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export type TeamPerson = { name: string; role?: string; brief?: string | null; portrait: string };
const pad = (n: number) => String(n).padStart(2, "0");

export function Person({ p, n, large, onOpen }: { p: { name: string; role?: string; brief?: string | null; portrait: string }; n: number; large?: boolean; onOpen: () => void }) {
  return <li className="group">
    <button type="button" onClick={onOpen} aria-label={`Read the profile of ${p.name}`}
      className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky focus-visible:ring-offset-4 focus-visible:ring-offset-surface-white">
      <div className="relative overflow-hidden bg-ink/5">
        <img src={p.portrait} alt={p.name} loading="lazy" className="aspect-[4/5] w-full object-cover object-top grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
        <span className="absolute left-0 top-0 bg-surface-white px-3 py-1.5 font-sans text-xs font-semibold tracking-[0.2em] text-ink">{pad(n)}</span>
      </div>
      <div className="mt-5 border-l-2 border-brand-red pl-4">
        <h3 className={large ? "text-2xl md:text-3xl" : "text-xl"}>{p.name}</h3>
        {p.role && <p className="mt-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand-red">{p.role}</p>}
        {p.brief && <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-ink/70">{p.brief}</p>}
        <span className="mt-4 inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
          Read profile <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </button>
  </li>;
}

/** Full profile: larger portrait, name, role and the complete bio. */
export function PersonProfile({ member, onClose }: { member: { name: string; role?: string; brief?: string | null; portrait: string } | null; onClose: () => void }) {
  return <Dialog open={!!member} onOpenChange={(o) => { if (!o) onClose(); }}>
    <DialogContent className="max-h-[88vh] overflow-y-auto border-ink/10 sm:max-w-2xl">
      {member && <>
        <DialogHeader className="border-b border-ink/15 pb-4">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red">Our people</p>
          <DialogTitle className="font-display text-3xl leading-tight">{member.name}</DialogTitle>
          {member.role && <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand-red">{member.role}</p>}
        </DialogHeader>
        <div className="grid gap-8 sm:grid-cols-[13rem_1fr]">
          <img src={member.portrait} alt={member.name} className="aspect-[4/5] w-full rounded-sm object-cover object-top" />
          <div>
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/50">Bio</h3>
            <p className="mt-3 whitespace-pre-line border-l-2 border-brand-red pl-4 text-sm leading-relaxed text-ink/80">
              {member.brief || "No bio recorded yet."}
            </p>
          </div>
        </div>
      </>}
    </DialogContent>
  </Dialog>;
}

export function Cta() {
  return <section className="bg-ink py-24 text-ink-foreground md:py-32">
    <div className={`${wrap} flex flex-col gap-10 md:flex-row md:items-end md:justify-between`}>
      <h2 className="max-w-2xl text-4xl leading-tight md:text-6xl">Work with the people <em className="text-brand-sky">behind the build.</em></h2>
      <Link to="/start-project" className="group inline-flex items-center gap-3 self-start bg-brand-red px-7 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-ink-foreground transition-opacity hover:opacity-90 md:self-auto">
        Start a project <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  </section>;
}

/** Inner page hero: the navy banner ends in the sweeping brand wave. */
export function Hero({ eyebrow = "Our people", title = <>Many specialists.<br /><em className="text-brand-sky">One connected team.</em></>, text = "Behind every marine project are people working across design, construction, engineering, integration and support." }: { eyebrow?: string; title?: React.ReactNode; text?: string }) {
  return <section className="relative overflow-hidden bg-ink text-ink-foreground">
    <img src={workboat} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-25" />
    <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/50" />
    <div className={`relative ${wrap}`}>
      <div className="grid gap-10 border-t border-ink-foreground/20 pt-24 pb-32 md:pt-32 md:pb-44 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.28em] text-brand-sky">{eyebrow}</p>
          <h1 className="mt-6 text-5xl leading-[1.02] md:text-7xl">{title}</h1>
        </div>
        <p className="self-end text-lg leading-relaxed text-ink-foreground/75 lg:col-span-4">{text}</p>
      </div>
    </div>
    <WaveSweepNestedThin />
  </section>;
}
