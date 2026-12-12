import { Fragment } from "react";
import Icon from "@/components/ui/Icon";
import type { Certification } from "@/data/certifications";

type CertificationGridProps = {
  items: Certification[];
  /** DigiSkills verification page, linked from every certificate that has a PDF */
  verifyUrl: string;
};

/** Lines joined with <br>, like the original markup. */
function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, i) => (
    <Fragment key={line}>
      {i > 0 ? <br /> : null}
      {line}
    </Fragment>
  ));
}

/** Certificate cards (=== certGrid() in the static build). Numbered 01, 02, ... in list order. */
export default function CertificationGrid({ items, verifyUrl }: CertificationGridProps) {
  return (
    <div className="eng crt" data-rvs="">
      {items.map((c, i) => (
        <article key={c.title}>
          <small>{`${String(i + 1).padStart(2, "0")} · Issued ${c.issued}`}</small>
          <h3>{c.title}</h3>
          {c.pdf ? (
            <>
              <p>
                <Lines lines={[`DigiSkills · ${c.run[0]}`, ...c.run.slice(1)]} />
                <br />
                Certificate ID <b>{c.id}</b>
              </p>
              <div className="crl">
                <a href={`/certificates/${c.pdf}`} target="_blank" rel="noopener">
                  View certificate <Icon name="ur" />
                </a>
                <a href={verifyUrl} target="_blank" rel="noopener">
                  Verify <Icon name="ur" />
                </a>
              </div>
            </>
          ) : (
            <>
              <p>
                <Lines lines={c.run} />
                {c.id ? (
                  <>
                    <br />
                    Certificate ID <b>{c.id}</b>
                  </>
                ) : null}
              </p>
              <div className="crl">
                {c.links ? (
                  c.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener">
                      {l.label} <Icon name="ur" />
                    </a>
                  ))
                ) : (
                  <span>Certificate on request</span>
                )}
              </div>
            </>
          )}
        </article>
      ))}
    </div>
  );
}
