import Icon from "@/components/ui/Icon";
import type { ContactChannel } from "@/data/contact";
import IslamabadClock from "./IslamabadClock";

/** Left column of the contact page: direct channels and the live Islamabad clock. */
export default function ContactChannels({ channels, timeZone }: { channels: ContactChannel[]; timeZone: string }) {
  return (
    <aside className="ctl" data-rv="">
      <p className="eyb2">Prefer to write?</p>
      <h2 className="h2x">
        Let&apos;s
        <br />
        <em>talk.</em>
      </h2>
      <ul className="chs">
        {channels.map((c) => (
          <li key={c.label}>
            <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener" } : {})}>
              <span className="ci">
                <Icon name={c.icon} />
              </span>
              <span>
                <small>{c.label}</small>
                <strong>{c.value}</strong>
              </span>
              <Icon name="ur" size={16} />
            </a>
          </li>
        ))}
      </ul>
      <p className="ctnote">
        <span className="lvdot" aria-hidden="true"></span>
        <span>
          Islamabad now <IslamabadClock timeZone={timeZone} /> · Calls 10:00 – 20:00 PKT, Mon – Fri
        </span>
      </p>
    </aside>
  );
}
