import { pad2 } from "@/data/projects";

type ProcessStepsProps = {
  steps: { title: string; text: string }[];
};

/** Numbered process list (`ol.prc`). */
export default function ProcessSteps({ steps }: ProcessStepsProps) {
  return (
    <ol className="prc" data-rvs>
      {steps.map((s, i) => (
        <li key={s.title}>
          <b>{pad2(i + 1)}</b>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
