import matthew from "@/assets/matthew-wiggins.jpg.asset.json";
import james from "@/assets/james-bender.jpg.asset.json";
import patrick from "@/assets/patrick-miller.jpg.asset.json";
import rohan from "@/assets/rohan-langford.jpg.asset.json";
import perAndrea from "@/assets/per-andrea-hietland.png.asset.json";
import shaneObrien from "@/assets/shane-obrien.png.asset.json";
import megan from "@/assets/megan-annan.jpg.asset.json";
import elliot from "@/assets/elliot-kendrick.jpg.asset.json";
import marcus from "@/assets/marcus-carter.jpg.asset.json";
import derek from "@/assets/derek-bewg.jpg.asset.json";
import john from "@/assets/john-polmear.jpg.asset.json";
import nesreen from "@/assets/nesreen-yara-abudalo.jpg.asset.json";

export const team: { name: string; role?: string; portrait: string }[] = [
  { name: "Matt Wiggins", role: "Chief Executive Officer", portrait: matthew.url },
  { name: "James Bender", role: "Chief Systems Officer", portrait: james.url },
  { name: "Patrick Miller", role: "General Development Manager", portrait: patrick.url },
  { name: "Rohan Langford", role: "Naval Architect", portrait: rohan.url },
  { name: "Per Andrea Hietland", portrait: perAndrea.url },
  { name: "Shane O'Brien", portrait: shaneObrien.url },
  { name: "Megan Annan", role: "Finance & Operations Manager", portrait: megan.url },
  { name: "Elliot Kendrick", role: "Head Of Projects", portrait: elliot.url },
  { name: "Marcus Carter", role: "Draftsman", portrait: marcus.url },
  { name: "Derek Bewg", role: "Chief Marine Officer", portrait: derek.url },
  { name: "John Polmear", role: "Naval Architect", portrait: john.url },
  { name: "Nesreen (Yara) Abudalo", role: "Operations Manager", portrait: nesreen.url },
];