import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Facebook, Instagram, Linkedin } from "lucide-react";
import logoDark from "@/assets/global-ocean-logo-dark.png.asset.json";

/** Official Global Ocean social profiles. Keep in sync with the live links. */
export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/globaloceangroup",
    handle: "globaloceangroup",
    Icon: Linkedin,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/Globaloceangroup",
    handle: "Globaloceangroup",
    Icon: Facebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/globaloceangroup",
    handle: "globaloceangroup",
    Icon: Instagram,
  },
] as const;

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Services", href: "/services" },
  { label: "Intelligence", href: "/ocean-brief" },
  { label: "Global Footprint", href: "/global-footprint" },
  { label: "Contact", href: "/contact" },
];

/** Low-key team-only shortcuts: kept out of the main navigation on purpose. */
const teamAccessLinks = [
  { label: "Admin Desk", href: "/admin" },
  { label: "Submit a brief", href: "/submit/brief" },
  { label: "James / Oxygen", href: "/james/oxygen" },
];

/** Site-wide closing footer: brand, navigation, social profiles and copyright. */
export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className={`${wrap} py-16 md:py-20`}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Link to="/" aria-label="Global Ocean home" className="inline-block">
              <img src={logoDark.url} alt="Global Ocean" width={1920} height={357} className="h-14 w-auto" />
            </Link>
            <p className="mt-7 max-w-sm font-display text-lg leading-snug text-ink-foreground/85 md:text-xl">
              Supporting life, above and below the water
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-4">
            <p className="eyebrow text-brand-sky">Explore</p>
            <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-foreground/80 transition-colors hover:text-ink-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow text-brand-sky">Follow Global Ocean</p>
            <ul className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Global Ocean on ${label}`}
                    className="inline-flex size-11 items-center justify-center border border-ink-foreground/35 text-ink-foreground/90 transition-colors hover:border-brand-sky hover:text-brand-sky"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="/talk-to-a-specialist"
              className="group mt-8 inline-flex items-center gap-3 border-b border-transparent pb-2 text-sm font-semibold uppercase tracking-[0.18em] text-ink-foreground transition-colors md:border-ink-foreground/40 md:hover:border-brand-sky md:hover:text-brand-sky"
            >
              Talk to a marine specialist
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-ink-foreground/20 pt-8 text-xs text-ink-foreground/65 md:mt-14">
          <p>© {new Date().getFullYear()} Global Ocean. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="uppercase tracking-[0.22em]">Marine · Service and Maintenance · Finance</p>
            <nav aria-label="Team access" className="flex items-center gap-x-5">
              {teamAccessLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[11px] uppercase tracking-[0.18em] text-ink-foreground/45 transition-colors hover:text-ink-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
