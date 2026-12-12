"use client";

import { useEffect, useRef, type CSSProperties, type KeyboardEvent, type MouseEvent } from "react";
import Link from "next/link";
import type { MenuRow, SocialLink } from "@/data/navigation";
import { closeMenu, useMenuOpen } from "@/components/runtime/menu-store";
import Icon from "@/components/ui/Icon";
import { SaMark } from "./ShellIcons";
import SmartLink from "./SmartLink";
import SocialLinks from "./SocialLinks";

type SiteMenuProps = {
  /** Menu rows (built on the server by `menuRows(site)`). */
  rows: MenuRow[];
  /** Top-bar ".mns" icon links. */
  social: SocialLink[];
};

/** Full-screen menu (#mnu). Opened by the header ".mbtn"; Escape / close button / any link closes it. */
export default function SiteMenu({ rows, social }: SiteMenuProps) {
  const open = useMenuOpen();
  const ref = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => closeBtn.current?.focus(), 60);
    return () => clearTimeout(t);
  }, [open]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const m = ref.current;
    if (!m) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeMenu();
    } else if (e.key === "Tab") {
      const f = [...m.querySelectorAll<HTMLElement>("a[href],button")];
      const a = f[0];
      const z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    }
  };

  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest("a")) closeMenu(false);
  };

  return (
    <div
      ref={ref}
      className={open ? "mnu open" : "mnu"}
      id="mnu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      inert={!open}
      data-lenis-prevent=""
      onKeyDown={onKeyDown}
      onClick={onClick}
    >
      <div className="mnt">
        <Link className="mnl" href="/">
          <span className="mnlg">
            <SaMark />
          </span>
          <span>Portfolio</span>
        </Link>
        <div className="mns">
          <SocialLinks links={social} />
        </div>
        <button ref={closeBtn} className="mnx" type="button" aria-label="Close menu" onClick={() => closeMenu()}>
          <i></i>
          <i></i>
        </button>
      </div>
      <ol className="mnr">
        {rows.map((row, i) => (
          <li key={row.href} className={`mr ${row.side}`} style={{ "--i": i } as CSSProperties}>
            <SmartLink className="mw" href={row.href}>
              <span>{row.label}</span>
            </SmartLink>
            <span className="ms" aria-hidden="true"></span>
            {row.caption ? (
              <p className="mc">
                {row.caption[0]}
                <br />
                {row.caption[1]}
              </p>
            ) : null}
            {row.groups?.map((group, g) => (
              <ul key={g} className={g ? "mk mk2" : "mk"}>
                {group.map((l) => (
                  <li key={l.label}>
                    <SmartLink href={l.href} newTab={l.newTab} className={l.all ? "mka" : undefined}>
                      {l.label}
                      {l.all ? <Icon name="r" size={13} /> : null}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            ))}
            <svg className="mo" viewBox="0 0 300 46" preserveAspectRatio="none" aria-hidden="true">
              <polyline points="0,45 46,1 300,1" pathLength={1} />
            </svg>
          </li>
        ))}
      </ol>
    </div>
  );
}
