import type { Stat } from "@/data/home";

/** Stats band (section.band.sband). Numeric values count up on scroll (HomeMotion). */
export default function StatsBand({ stats }: { stats: Stat[] }) {
  return (
    <section className="band sband">
      <div className="wrap">
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd className={s.small ? "sm" : undefined}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
