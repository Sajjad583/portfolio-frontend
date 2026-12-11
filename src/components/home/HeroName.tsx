type HeroNameProps = {
  /** Accessible name of the heading. */
  label: string;
  /** Words of the giant name; each letter becomes a .hxc span (sized and animated by HomeMotion). */
  words: readonly string[];
};

/** The giant name under the hero stage (h1.hxn). */
export default function HeroName({ label, words }: HeroNameProps) {
  return (
    <h1 className="hxn" id="hxn" aria-label={label}>
      {words.map((w) => (
        <span className="hxw" aria-hidden="true" key={w}>
          {[...w].map((ch, i) => (
            <span className="hxc" key={i}>
              {ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
