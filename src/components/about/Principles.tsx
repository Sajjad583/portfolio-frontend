"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";
import type { Principle } from "@/data/about";

type PrinciplesProps = {
  items: Principle[];
};

const pad = (n: number) => String(n).padStart(2, "0");

/** "How I work" panels: hovering (mouse) or focusing a panel opens it; the first one starts open. */
export default function Principles({ items }: PrinciplesProps) {
  const [active, setActive] = useState(0);
  return (
    <div className="sp4 pr4" role="list" aria-label="How I work">
      {items.map((p, i) => (
        <div
          key={p.title}
          className={i === active ? "sp on" : "sp"}
          role="listitem"
          tabIndex={0}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setActive(i);
          }}
          onFocus={() => setActive(i)}
        >
          <span className="spt">
            <span>{`Principle ${pad(i + 1)} / ${pad(items.length)}`}</span>
            <span className="spa" aria-hidden="true">
              <Icon name={p.icon} size={16} />
            </span>
          </span>
          <span className="spv" aria-hidden="true">
            {p.title}
          </span>
          <span className="spc">
            <span className="sph">{p.title}</span>
            <span className="spd">{p.text}</span>
            <span className="sptags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </span>
          </span>
          <span className="spn" aria-hidden="true">
            {pad(i + 1)}
          </span>
        </div>
      ))}
    </div>
  );
}
