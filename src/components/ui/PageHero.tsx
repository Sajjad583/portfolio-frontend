type PageHeroProps = {
  /** Small eyebrow, e.g. "Index" */
  kicker: string;
  /** Line under the eyebrow, e.g. "Read it first" */
  label: string;
  /** Giant page title (split into letters and fitted by the runtime) */
  title: string;
  /** Optional superscript after the title, e.g. "07" */
  sup?: string;
  /** Two chips: [black chip, grey chip] */
  chips: [string, string];
  /** Intro paragraph */
  lead: string;
  /** Items for the dark band under the title; numbered 01, 02, ... */
  band: string[];
};

/** Hero used at the top of every inner page (Work, Services, About, ...). */
export default function PageHero({ kicker, label, title, sup, chips, lead, band }: PageHeroProps) {
  return (
    <section className="pgh" aria-labelledby="pht">
      <div className="phs">
        <div className="phl">
          <p className="hxk">{kicker}</p>
          <p className="phk">{label}</p>
        </div>
        <div className="phc">
          <span className="hxchip">{chips[0]}</span>
          <span className="hxchip hxchip2">{chips[1]}</span>
        </div>
        <p className="phd">{lead}</p>
      </div>
      <h1 className="phn" id="pht">
        <span className="phw">{title}</span>
        {sup ? <sup>{sup}</sup> : null}
      </h1>
      <div className="phb">
        <ul>
          {band.map((item, i) => (
            <li key={item}>
              <b>{String(i + 1).padStart(2, "0")}</b>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
