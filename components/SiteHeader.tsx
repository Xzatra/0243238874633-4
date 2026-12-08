import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LanguageToggle } from "@/components/LanguageToggle";
import logoDark from "@/assets/global-ocean-logo-dark.png.asset.json";

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

type NavLink = { label: string; href: string };
type NavGroup = { label: string; children: NavLink[] };
export type SiteNavItem = NavLink | NavGroup;

const isGroup = (item: SiteNavItem): item is NavGroup => "children" in item;

/** Primary site navigation, shared by every page. Hash links are root-relative so they work from any route. */
export const siteNavLinks: SiteNavItem[] = [
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  {
    label: "Services",
    children: [
      { label: "All services", href: "/services" },
      { label: "Shipbuilding", href: "/companies/marine" },
      { label: "Air Systems", href: "/companies/air" },
      { label: "Power Generation", href: "/companies/power" },
      { label: "Oxygen Systems", href: "/companies/oxygen" },
      { label: "Service and Maintenance", href: "/companies/engineering" },
      { label: "Finance", href: "/companies/finance" },
    ],
  },
  { label: "Intelligence", href: "/ocean-brief" },
  { label: "Contact", href: "/contact" },
];

/** One entry inside an open dropdown. Hash links scroll to a homepage section, so they stay plain anchors. */
function NavChild({ child, className, onNavigate }: { child: NavLink; className: string; onNavigate: () => void }) {
  if (child.href.includes("#"))
    return (
      <a key={child.href} href={child.href} onClick={onNavigate} className={className}>
        {child.label}
      </a>
    );
  return (
    <Link key={child.href} to={child.href} onClick={onNavigate} className={className}>
      {child.label}
    </Link>
  );
}

/**
 * Site-wide header. Default mode is a sticky solid navy bar.
 * `overlay` mode (homepage hero) starts transparent over the hero media and turns solid on scroll.
 */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const groupRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  useEffect(() => {
    if (!openGroup) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenGroup(null);
    };
    const onClick = (event: MouseEvent) => {
      if (!groupRefs.current[openGroup]?.contains(event.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [openGroup]);

  const transparent = overlay && !scrolled && !menuOpen;

  return (
    <header
      className={`${overlay ? "fixed" : "sticky"} inset-x-0 top-0 z-50 text-ink-foreground transition-colors duration-300 ${
        transparent ? "" : "bg-ink/95 backdrop-blur-md"
      }`}
    >
      <div className={`${wrap} flex items-center justify-between transition-all duration-300 ${overlay && !scrolled ? "py-7" : "py-4"}`}>
        <Link to="/" aria-label="Global Ocean home" className="p-2">
          <img src={logoDark.url} alt="Global Ocean" width={1920} height={357} className="h-12 w-auto md:h-16" />
        </Link>
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
          {siteNavLinks.map((n) => {
            if (isGroup(n)) {
              const open = openGroup === n.label;
              return (
                <div
                  key={n.label}
                  ref={(el) => {
                    groupRefs.current[n.label] = el;
                  }}
                  className="relative"
                  onMouseEnter={() => setOpenGroup(n.label)}
                  onMouseLeave={() => setOpenGroup(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenGroup(open ? null : n.label)}
                    aria-expanded={open}
                    className={`eyebrow inline-flex items-center gap-1.5 transition-colors duration-200 ${open ? "text-brand-sky" : "opacity-75 hover:text-brand-sky hover:opacity-100"}`}
                  >
                    {n.label}
                    <ChevronDown className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open && (
                    <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                      <div className="w-max min-w-52 border border-ink-foreground/15 bg-ink/98 p-2 shadow-2xl backdrop-blur-md">
                        {n.children.map((child) => (
                          <NavChild
                            key={child.href}
                            child={child}
                            onNavigate={() => setOpenGroup(null)}
                            className="eyebrow block whitespace-nowrap border-l-2 border-transparent px-4 py-3.5 opacity-80 transition-all hover:border-brand-red hover:bg-ink-foreground/10 hover:text-brand-sky hover:opacity-100"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }
            return n.href.includes("#") ? (
              <a key={n.label} href={n.href} className="eyebrow opacity-75 transition-colors hover:text-brand-sky hover:opacity-100">
                {n.label}
              </a>
            ) : (
              <Link key={n.label} to={n.href} className="eyebrow opacity-75 transition-colors hover:text-brand-sky hover:opacity-100">
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <LanguageToggle />
          <a href="/start-project" className="eyebrow hidden bg-brand-red px-5 py-3.5 text-accent-foreground transition-colors hover:bg-brand-deep sm:block">
            Start a project
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex items-center justify-center p-2 xl:hidden"
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="border-t border-ink-foreground/15 bg-ink/95 backdrop-blur-md xl:hidden" aria-label="Mobile">
          <div className={`${wrap} flex flex-col py-4`}>
            {siteNavLinks.map((n) => {
              if (isGroup(n)) {
                const open = openSubmenu === n.label;
                return (
                  <div key={n.label} className="border-b border-ink-foreground/10">
                    <button
                      type="button"
                      onClick={() => setOpenSubmenu(open ? null : n.label)}
                      aria-expanded={open}
                      className="eyebrow flex w-full items-center justify-between py-4 opacity-85"
                    >
                      {n.label}
                      <ChevronDown className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                    </button>
                    {open && (
                      <div className="pb-2">
                        {n.children.map((child) => (
                          <NavChild
                            key={child.href}
                            child={child}
                            onNavigate={() => {
                              setOpenSubmenu(null);
                              setMenuOpen(false);
                            }}
                            className="eyebrow block border-l-2 border-brand-red/60 py-3.5 pl-5 opacity-80"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return n.href.includes("#") ? (
                <a key={n.label} href={n.href} onClick={() => setMenuOpen(false)} className="eyebrow border-b border-ink-foreground/10 py-4 opacity-85 last:border-0">
                  {n.label}
                </a>
              ) : (
                <Link key={n.label} to={n.href} onClick={() => setMenuOpen(false)} className="eyebrow border-b border-ink-foreground/10 py-4 opacity-85 last:border-0">
                  {n.label}
                </Link>
              );
            })}
            <a
              href="/start-project"
              onClick={() => setMenuOpen(false)}
              className="eyebrow mt-4 bg-brand-red px-5 py-4 text-center text-accent-foreground transition-colors hover:bg-brand-deep sm:hidden"
            >
              Start a project
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
