import Link from "next/link";
import { ArrowDown } from "lucide-react";
import Icon from "@/components/ui/Icon";
import {
  HOME_ACTIONS,
  HOME_AI_TOOLKIT,
  HOME_AI_TOOLS,
  HOME_BULLETS,
  HOME_CHIPS,
  HOME_INTRO,
  HOME_NAME,
  HOME_ROLES,
  HOME_THOUGHTS,
} from "@/data/home";
import AiToolkit from "./AiToolkit";
import HeroName from "./HeroName";
import HeroPortrait from "./HeroPortrait";
import RoleRotator from "./RoleRotator";

/** Home hero (section.hero2.hx). */
export default function HomeHero() {
  return (
    <section className="hero2 hx" aria-labelledby="hxn">
      <div className="hxstage">
        <div className="hxl hxf">
          <p className="hxk">Currently</p>
          <p className="hxrole">
            <RoleRotator roles={HOME_ROLES} />
          </p>
          <p className="hxsm">
            WordPress &amp; Laravel
            <br />
            Islamabad, PK
          </p>
        </div>
        <HeroPortrait src="/images/sajjad-portrait.png" width={895} height={1120} thoughts={HOME_THOUGHTS} />
        <div className="hxcp hxf">
          {HOME_CHIPS.map((c) => (
            <span className={c.className} key={c.label}>
              {c.label}
            </span>
          ))}
        </div>
        <p className="hxd hxf">{HOME_INTRO}</p>
        <AiToolkit {...HOME_AI_TOOLKIT} tools={HOME_AI_TOOLS} />
      </div>
      <HeroName label={HOME_NAME.label} words={HOME_NAME.words} />
      <div className="hxband">
        <div className="hacts hxf">
          {HOME_ACTIONS.map((a) => (
            <Link className={a.className} href={a.href} key={a.href}>
              {a.label} <Icon name="ur" size={18} className="ico" />
            </Link>
          ))}
        </div>
        <ul className="hxb" aria-label="What I do">
          {HOME_BULLETS.map((b) => (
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
