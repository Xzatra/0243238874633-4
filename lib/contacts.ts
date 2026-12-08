import { team } from "@/lib/team";

export type Contact = { enquiryOnly?: boolean; name: string; role: string; region?: string; phone?: string; email?: string; portrait?: string | undefined };

const portrait = (name: string) => team.find((t) => t.name === name)?.portrait;
const p = (name: string, role: string, extra: Partial<Contact> = {}): Contact => ({ name, role, portrait: portrait(name), ...extra });

/** Executive and manager contacts only. Emails show TBD until confirmed, except Matt. Per is reached through a private enquiry form so his details stay off the site. */
export const MATT = p("Matt Wiggins", "Chief Executive Officer", { region: "Australia", phone: "+61 410 679 739", email: "matt@globalocean.com.au" });
export const PER = p("Per Andrea Hietland", "International Commercial Officer", { region: "United Arab Emirates", enquiryOnly: true });
const JAMES = p("James Bender", "Chief Systems Officer");
const PATRICK = p("Patrick Miller", "General Development Manager");
const DEREK = p("Derek Bewg", "Chief Marine Officer");
const ELLIOT = p("Elliot Kendrick", "Head Of Projects");
const MEGAN = p("Megan Annan", "Finance & Operations Manager");
const NESREEN = p("Nesreen (Yara) Abudalo", "Operations Manager");
const SHANE = p("Shane O'Brien", "Chief Technical Officer", { region: "New Zealand" });

export const serviceContacts: Record<string, Contact[]> = {
  marine: [MATT, DEREK, ELLIOT, PATRICK],
  air: [SHANE, PATRICK, PER],
  power: [SHANE, PATRICK, PER],
  oxygen: [JAMES, PER, PATRICK],
  engineering: [JAMES, PATRICK, NESREEN],
  finance: [MATT, MEGAN],
};

export const generalContacts: Contact[] = [MATT, PER, NESREEN];
