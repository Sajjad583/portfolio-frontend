import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "@/components/ui/Icon";

type SectionHeadProps = {
  title: ReactNode;
  caption: ReactNode;
  /** Round arrow link at the end of the caption. */
  href: string;
  linkLabel: string;
};

/** Home section heading with caption, angled rule and round arrow link (div.xhead). */
export default function SectionHead({ title, caption, href, linkLabel }: SectionHeadProps) {
  return (
    <div className="xhead">
      <h2>{title}</h2>
      <div className="xcap">
        <p>{caption}</p>
        <svg className="xco" viewBox="0 0 200 46" preserveAspectRatio="none" aria-hidden="true">
          <polyline points="0,45 40,1 200,1" pathLength="1" />
        </svg>
        <Link className="xround" href={href} aria-label={linkLabel}>
          <Icon name="r" size={18} className="" />
        </Link>
      </div>
    </div>
  );
}
