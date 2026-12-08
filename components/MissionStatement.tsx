const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

export function MissionStatement() {
  return (
    <section id="mission" aria-labelledby="mission-title" className="bg-surface-white text-ink">
      <div className={`${wrap} py-28 md:py-40`}>
        <p className="eyebrow text-brand-red">Our mission</p>
        <h2
          id="mission-title"
          className="mt-10 max-w-6xl text-4xl leading-[1.03] sm:text-5xl md:text-6xl lg:text-[5.25rem]"
        >
          To deliver complete marine operations at{" "}
          <em className="text-brand-red">uncompromising quality</em> and a fair price,{" "}
          and stand behind them for the life of the work.
        </h2>
        <div className="mt-16 flex items-center gap-6 border-t border-ink/15 pt-8">
          <span className="eyebrow text-ink/45">Global Ocean</span>
          <span aria-hidden="true" className="h-px flex-1 bg-ink/10" />
          <span className="eyebrow text-ink/45">Supporting life, above and below the water</span>
        </div>
      </div>
    </section>
  );
}
