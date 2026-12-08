// Derives a country name from a free-text location such as "Bergen, Norway",
// "Perth" or "Ho Chi Minh City, Vietnam". Locations are typed by visitors, so
// this is best-effort: known countries and common cities/regions resolve to a
// canonical country, anything unrecognisable falls back to "Other".

const ALIASES: Record<string, string> = {
  // Countries (canonical names map to themselves)
  australia: "Australia",
  norway: "Norway",
  vietnam: "Vietnam",
  "viet nam": "Vietnam",
  canada: "Canada",
  "united states": "United States",
  usa: "United States",
  "u.s.a.": "United States",
  "u.s.": "United States",
  us: "United States",
  america: "United States",
  "united kingdom": "United Kingdom",
  uk: "United Kingdom",
  "u.k.": "United Kingdom",
  "great britain": "United Kingdom",
  england: "United Kingdom",
  scotland: "United Kingdom",
  wales: "United Kingdom",
  ireland: "Ireland",
  "new zealand": "New Zealand",
  singapore: "Singapore",
  malaysia: "Malaysia",
  indonesia: "Indonesia",
  philippines: "Philippines",
  thailand: "Thailand",
  japan: "Japan",
  "south korea": "South Korea",
  korea: "South Korea",
  china: "China",
  "hong kong": "Hong Kong",
  india: "India",
  "united arab emirates": "United Arab Emirates",
  uae: "United Arab Emirates",
  "u.a.e.": "United Arab Emirates",
  dubai: "United Arab Emirates",
  "abu dhabi": "United Arab Emirates",
  qatar: "Qatar",
  doha: "Qatar",
  "saudi arabia": "Saudi Arabia",
  oman: "Oman",
  bahrain: "Bahrain",
  kuwait: "Kuwait",
  netherlands: "Netherlands",
  holland: "Netherlands",
  germany: "Germany",
  france: "France",
  spain: "Spain",
  portugal: "Portugal",
  italy: "Italy",
  greece: "Greece",
  turkey: "Turkey",
  denmark: "Denmark",
  sweden: "Sweden",
  finland: "Finland",
  iceland: "Iceland",
  poland: "Poland",
  belgium: "Belgium",
  croatia: "Croatia",
  "south africa": "South Africa",
  brazil: "Brazil",
  chile: "Chile",
  mexico: "Mexico",
  panama: "Panama",
  fiji: "Fiji",
  "papua new guinea": "Papua New Guinea",

  // Cities and regions seen in Global Ocean enquiries
  perth: "Australia",
  fremantle: "Australia",
  sydney: "Australia",
  melbourne: "Australia",
  brisbane: "Australia",
  adelaide: "Australia",
  darwin: "Australia",
  hobart: "Australia",
  tasmania: "Australia",
  cairns: "Australia",
  "gold coast": "Australia",
  newcastle: "Australia",
  bergen: "Norway",
  oslo: "Norway",
  stavanger: "Norway",
  trondheim: "Norway",
  tromso: "Norway",
  "tromsø": "Norway",
  alesund: "Norway",
  "ålesund": "Norway",
  vancouver: "Canada",
  victoria: "Canada",
  halifax: "Canada",
  "st. john's": "Canada",
  toronto: "Canada",
  montreal: "Canada",
  "ho chi minh city": "Vietnam",
  "ho chi minh": "Vietnam",
  saigon: "Vietnam",
  hanoi: "Vietnam",
  "da nang": "Vietnam",
  "hai phong": "Vietnam",
  vung: "Vietnam",
  seattle: "United States",
  houston: "United States",
  "new orleans": "United States",
  miami: "United States",
  "san diego": "United States",
  "los angeles": "United States",
  anchorage: "United States",
  london: "United Kingdom",
  southampton: "United Kingdom",
  aberdeen: "United Kingdom",
  liverpool: "United Kingdom",
  auckland: "New Zealand",
  wellington: "New Zealand",
  christchurch: "New Zealand",
  rotterdam: "Netherlands",
  amsterdam: "Netherlands",
  hamburg: "Germany",
  bremerhaven: "Germany",
  marseille: "France",
  barcelona: "Spain",
  lisbon: "Portugal",
  genoa: "Italy",
  athens: "Greece",
  piraeus: "Greece",
  istanbul: "Turkey",
  copenhagen: "Denmark",
  gothenburg: "Sweden",
  helsinki: "Finland",
  reykjavik: "Iceland",
  "cape town": "South Africa",
  durban: "South Africa",
  "rio de janeiro": "Brazil",
  santos: "Brazil",
  valparaiso: "Chile",
  "mexico city": "Mexico",
  suva: "Fiji",
  jeddah: "Saudi Arabia",
  muscat: "Oman",
};

function normalise(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, " ").replace(/[.\s]+$/g, "");
}

function titleCase(s: string): string {
  return s
    .split(/\s+/)
    .map((w) => (w.length > 0 ? w[0]!.toUpperCase() + w.slice(1) : w))
    .join(" ");
}

export function countryFromLocation(location: string | null | undefined): string {
  if (!location || !location.trim()) return "Other";
  const segments = location.split(",").map((s) => s.trim()).filter(Boolean);
  const last = segments[segments.length - 1] ?? "";
  const candidates = segments.length > 1 ? [last, location] : [location];
  for (const c of candidates) {
    const hit = ALIASES[normalise(c)];
    if (hit) return hit;
  }
  // Unknown trailing segment that looks like a real place name (starts with a
  // capital letter) is shown as-is, so new countries appear without code changes.
  if (segments.length > 1 && /^[A-ZÀ-Þ]/.test(last)) return titleCase(last);
  return "Other";
}
