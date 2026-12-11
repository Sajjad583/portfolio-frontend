import type { Award } from "@/data/about";

/** Awards & honours cards. */
export default function AwardsGrid({ items }: { items: Award[] }) {
  return (
    <div className="eng" data-rvs="">
      {items.map((a) => (
        <article key={a.n}>
          <small>{`${a.n} · ${a.date}`}</small>
          <h3>{a.title}</h3>
          <p>{a.text}</p>
        </article>
      ))}
    </div>
  );
}
