import type { CSSProperties } from "react";

import type { ServiceColour } from "@/lib/companies";

type ServiceColourStyle = CSSProperties & {
  "--service": string;
  "--service-text": string;
  "--service-on-dark": string;
  "--service-foreground": string;
};

/** Semantic service accents. Shipbuilding and Pacific retain readable tints on navy; Service and Maintenance uses exact brand red. */
export const serviceColourStyles: Record<ServiceColour, ServiceColourStyle> = {
  navy: {
    "--service": "var(--service-shipbuilding)",
    "--service-text": "var(--service-shipbuilding)",
    "--service-on-dark": "var(--brand-sky)",
    "--service-foreground": "var(--ink-foreground)",
  },
  pacific: {
    "--service": "var(--brand-deep)",
    "--service-text": "var(--brand-deep)",
    "--service-on-dark": "var(--service-pacific-on-dark)",
    "--service-foreground": "var(--ink-foreground)",
  },
  cyan: {
    "--service": "var(--brand-sky)",
    "--service-text": "var(--service-cyan-text)",
    "--service-on-dark": "var(--brand-sky)",
    "--service-foreground": "var(--ink)",
  },
  red: {
    "--service": "var(--brand-red)",
    "--service-text": "var(--brand-red)",
    "--service-on-dark": "var(--brand-red)",
    "--service-foreground": "var(--ink-foreground)",
  },
  ocean: {
    "--service": "var(--accent)",
    "--service-text": "var(--service-ocean-text)",
    "--service-on-dark": "var(--accent)",
    "--service-foreground": "var(--ink)",
  },
};
