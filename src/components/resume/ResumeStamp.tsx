import BrandMark from "./BrandMark";

/** Round "rubber stamp" next to the name, with the text running along a circle. */
export default function ResumeStamp({ text }: { text: string }) {
  return (
    <svg className="cvst" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path id="cvc" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="60" cy="60" r="35" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
      <text>
        <textPath href="#cvc" startOffset="0">
          {text}
        </textPath>
      </text>
      <BrandMark x={43} y={46} decorative={false} />
    </svg>
  );
}
