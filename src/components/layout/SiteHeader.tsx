"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/data/site";
import type { SocialLink } from "@/data/navigation";
import { isMenuOpen, openMenu, useMenuOpen } from "@/components/runtime/menu-store";
import { useHeaderClock } from "@/components/runtime/clock-store";
import { SaMark } from "./ShellIcons";
import SocialLinks from "./SocialLinks";

type SiteHeaderProps = {
  /** Header ".soc" icon links. */
  social: SocialLink[];
  /** IANA time zone of the header clock. */
  timeZone: string;
};

/** Top bar: logo, primary nav (active link via aria-current), Islamabad clock, social icons, menu button. */
export default function SiteHeader({ social, timeZone }: SiteHeaderProps) {
  const pathname = usePathname();
  const menuOpen = useMenuOpen();
  const clock = useHeaderClock(timeZone);
  const ref = useRef<HTMLElement>(null);

  /* hide on scroll down, solid background after 80px */
  useEffect(() => {
    const h = ref.current;
    if (!h) return;
    let ly = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (Math.abs(y - ly) < 6) return;
      h.classList.toggle("hide", y > ly && y > 160 && !isMenuOpen());
      ly = y;
      h.classList.toggle("solid", y > 80);
    };
    const onFocus = () => h.classList.remove("hide");
    addEventListener("scroll", onScroll, { passive: true });
    h.addEventListener("focusin", onFocus);
    h.classList.toggle("solid", scrollY > 80);
    return () => {
      removeEventListener("scroll", onScroll);
      h.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <header ref={ref} className="top nb">
      <div className="nbw">
        <Link className="logo" href="/" aria-label="Home">
          <SaMark />
          <span className="nbt">
            Portfolio
            <br />
            Est. 2022
          </span>
        </Link>
        <nav aria-label="Primary">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}>
              <sup>{n.num}</sup>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="nbr">
          <p className="nbc">
            ISB <b id="nbclock">{clock}</b>
          </p>
          <div className="soc">
            <SocialLinks links={social} />
          </div>
          <button className="mbtn" type="button" aria-controls="mnu" aria-expanded={menuOpen} onClick={openMenu}>
            <span className="mbi" aria-hidden="true">
              <i></i>
              <i></i>
            </span>
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}
