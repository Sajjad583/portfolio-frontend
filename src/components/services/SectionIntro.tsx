import type { CSSProperties } from "react";

type SectionIntroProps = {
  /** Eyebrow above the heading */
  eyebrow: string;
  /** Heading id (referenced by the section's aria-labelledby) */
  id: string;
  /** First heading line */
  line: string;
  /** Second heading line, in <em> */
  em: string;
  /** Paragraph on the right */
  note: string;
  /** Text colour of the paragraph */
  noteColor: string;
};

/** Two-column section head (`.pg2`): eyebrow + two-line heading, note on the right. */
export default function SectionIntro({ eyebrow, id, line, em, note, noteColor }: SectionIntroProps) {
  const noteStyle: CSSProperties = { margin: 0, maxWidth: "46ch", justifySelf: "end", color: noteColor };
  return (
    <div className="pg2">
      <div data-rv>
        <p className="eyb2">{eyebrow}</p>
        <h2 className="h2x" id={id}>
          {line}
          <br />
          <em>{em}</em>
        </h2>
      </div>
      <p data-rv style={noteStyle}>
        {note}
      </p>
    </div>
  );
}
