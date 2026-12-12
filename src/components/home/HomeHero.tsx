import Link from "next/link";
import { ArrowDown } from "lucide-react";
import Icon from "@/components/ui/Icon";
import { getContent, getSetting } from "@/lib/content";
import AiToolkit from "./AiToolkit";
import HeroName from "./HeroName";
import HeroPortrait from "./HeroPortrait";
import RoleRotator from "./RoleRotator";

/** Home hero (section.hero2.hx). Content comes from the API (setting "home" and the home* collections). */
export default async function HomeHero() {
  const [home, roleItems, thoughtItems, bullets, aiTools] = await Promise.all([
    getSetting("home"),
    getContent("homeRoles"),
    getContent("homeThoughts"),
    getContent("homeBullets"),
    getContent("homeAiTools"),
  ]);
  const roles = roleItems.map((r) => r.text);
  const thoughts = thoughtItems.map((t) => t.text);

  return (
    <section className="hero2 hx" aria-labelledby="hxn">
      <div className="hxstage">
        <div className="hxl hxf">
          <p className="hxk">Currently</p>
          <p className="hxrole">
            <RoleRotator roles={roles} />
          </p>
          <p className="hxsm">
            WordPress &amp; Laravel
            <br />
            Islamabad, PK
          </p>
        </div>
        <HeroPortrait src={home.portrait} width={895} height={1120} thoughts={thoughts} />
        <div className="hxcp hxf">
          {home.chips.map((c) => (
            <span className={c.className} key={c.label}>
              {c.label}
            </span>
          ))}
        </div>
        <p className="hxd hxf">{home.intro}</p>
        <AiToolkit {...home.aiToolkit} tools={aiTools} />
      </div>
      <HeroName label={home.name.label} words={home.name.words} />
      <div className="hxband">
        <div className="hacts hxf">
          {home.actions.map((a) => (
            <Link className={a.className} href={a.href} key={a.href}>
              {a.label} <Icon name="ur" size={18} className="ico" />
            </Link>
          ))}
        </div>
        <ul className="hxb" aria-label="What I do">
          {bullets.map((b) => (
            <li key={b.n}>
              <b>{b.n}</b>
              {b.label}
            </li>
          ))}
          <li className="hxs">
            <span>Scroll</span>
            <ArrowDown className="lu" size={16} strokeWidth={2} aria-hidden="true" focusable="false" />
          </li>
        </ul>
      </div>
    </section>
  );
}
