import { formatProjectType } from "@/lib/brief-schema";

export type BriefRoute = { service: string; sales: string; director: string };

const shipbuilding: BriefRoute = { service: "Shipbuilding", sales: "Matt Wiggins", director: "Derek Bewg" };

/** Who owns each Start a Project choice, from the Group Services Overview sheet. */
const routes: Record<string, BriefRoute> = {
  "New vessel / workboat": shipbuilding,
  "Barge / specialist vessel": shipbuilding,
  "Custom vessel design": shipbuilding,
  "Marine infrastructure": shipbuilding,
  "Aquaculture infrastructure": { service: "Finance", sales: "Per Andreas Hietland", director: "Per Andreas Hietland" },
  "Oxygen / aeration system": { service: "Oxygen Systems", sales: "Patrick Miller", director: "James Bender" },
  "Service and Maintenance": { service: "Service and Maintenance", sales: "Patrick Miller", director: "James Bender" },
  "Air / power / compression": { service: "Air Systems and Power Generation", sales: "Patrick Miller", director: "Shane O'Brien" },
};

export const routeBrief = (projectType: string): BriefRoute =>
  routes[formatProjectType(projectType)] ?? { service: "General enquiry", sales: "Matt Wiggins", director: "Matt Wiggins" };
