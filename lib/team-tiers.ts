/** Team tiers from the Global Ocean org chart. Names are matched loosely (lowercase, letters only). */
export type Tier = "executives" | "managers" | "supervisors" | "engineers";

const chart: Record<Exclude<Tier, never>, string[]> = {
  executives: ["Matthew Wiggins", "Matt Wiggins", "James Bender", "Per Andreas Hietland", "Per Andrea Hietland", "Patrick Miller", "Derek Bewg", "Shane O'Brien"],
  managers: ["Elliot Kendrick", "Megan Annan"],
  supervisors: ["Quang Hung Tran", "Tran Quang Hung", "John Polmear", "Chris Hudson", "Peter Upton", "Nesreen Abudalo", "Nesreen (Yara) Abudalo"],
  engineers: ["Rohan Langford", "Marcus Carter", "Phu Dat Pham", "Pham Phu Dat", "Bui Trung Huy", "Tran Kim Tuyen", "Alex Malcolm", "Guillaume Toupin", "Mitch McGrannachan", "Keith Bowen", "Graham Okey"],
};

const key = (n: string) => n.toLowerCase().replace(/[^a-z]/g, "");
const index = new Map<string, { tier: Tier; pos: number }>();
(Object.keys(chart) as Tier[]).forEach((tier) => chart[tier].forEach((n, pos) => index.set(key(n), { tier, pos })));

/** People not on the chart default to the additional (engineers) team. */
export function tierOf(name: string): Tier { return index.get(key(name))?.tier ?? "engineers"; }

const technicians = ["Alex Malcolm", "Guillaume Toupin", "Mitch McGrannachan", "Keith Bowen", "Graham Okey"];
/** Splits the additional team into Engineers (naval architecture, drafting, project engineering) and Technicians (service crew), each in chart order. */
export function splitEngineers<T extends { name: string }>(people: T[]): { engineers: T[]; technicians: T[] } {
  const isTech = (n: string) => technicians.some((t) => key(t) === key(n));
  return { engineers: people.filter((p) => !isTech(p.name)), technicians: people.filter((p) => isTech(p.name)) };
}

/** Splits people into chart tiers, ordered left to right as on the chart. */
export function groupByTier<T extends { name: string }>(people: T[]): Record<Tier, T[]> {
  const out: Record<Tier, T[]> = { executives: [], managers: [], supervisors: [], engineers: [] };
  for (const p of people) out[tierOf(p.name)].push(p);
  const pos = (n: string) => index.get(key(n))?.pos ?? 999;
  for (const t of Object.keys(out) as Tier[]) out[t].sort((a, b) => pos(a.name) - pos(b.name));
  return out;
}
