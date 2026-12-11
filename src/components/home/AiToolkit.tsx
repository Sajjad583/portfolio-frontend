import type { CSSProperties } from "react";
import type { AiTool } from "@/data/home";
import AiToolIcon from "./AiToolIcon";

type AiToolkitProps = {
  label: string;
  kicker: string;
  text: string;
  tools: AiTool[];
};

/** One pinned tile on the AI toolkit board. */
export function AiToolTile({ tool }: { tool: AiTool }) {
  return (
    <li style={{ "--r": tool.tilt } as CSSProperties}>
      <AiToolIcon id={tool.id} />
      <span>{tool.name}</span>
    </li>
  );
}

/** The clipboard-style "AI toolkit" board in the hero (aside.hxai). */
export default function AiToolkit({ label, kicker, text, tools }: AiToolkitProps) {
  return (
    <aside className="hxai hxf" aria-label={label}>
      <span className="hxai-clip" aria-hidden="true"></span>
      <p className="hxai-k">{kicker}</p>
      <p className="hxai-t">{text}</p>
      <ul>
        {tools.map((t) => (
          <AiToolTile key={t.id} tool={t} />
        ))}
      </ul>
    </aside>
  );
}
