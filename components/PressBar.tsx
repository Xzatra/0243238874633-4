import intrafish from "@/assets/intrafish-official.png.asset.json";
import aquacultureMagazine from "@/assets/aquaculture-magazine-official.png.asset.json";
import aquafeed from "@/assets/aquafeed-official.svg.asset.json";

const publications = [
  { name: "IntraFish", logo: intrafish.url },
  { name: "Aquaculture Magazine", logo: aquacultureMagazine.url },
  { name: "AquaFeed.com", logo: aquafeed.url },
];

/* Scrolling coverage strip: logos drift continuously, pause on hover */
export function PressBar() {
  return (
    <section aria-label="As seen on" className="overflow-hidden border-y border-ink/15 bg-surface-white py-12 text-ink md:py-14">
      <p className="eyebrow mb-8 text-center text-muted-foreground">As seen on</p>
      <div className="[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="animate-press-marquee flex w-max items-center hover:[animation-play-state:paused]">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0} className="flex items-center gap-x-20 pr-20">
              {publications.map((publication) => (
                <li key={publication.name} className="min-w-0">
                  <img
                    src={publication.logo}
                    alt={copy === 0 ? publication.name : ""}
                    loading="lazy"
                    className="h-7 w-auto object-contain brightness-0 opacity-40 md:h-8"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
