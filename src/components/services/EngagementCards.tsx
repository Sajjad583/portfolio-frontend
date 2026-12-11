type EngagementCardsProps = {
  items: { kicker: string; title: string; text: string }[];
};

/** "Ways to work together" cards (`.eng`). */
export default function EngagementCards({ items }: EngagementCardsProps) {
  return (
    <div className="eng" data-rvs>
      {items.map((it) => (
        <article key={it.title}>
          <small>{it.kicker}</small>
          <h3>{it.title}</h3>
          <p>{it.text}</p>
        </article>
      ))}
    </div>
  );
}
