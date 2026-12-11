/* eslint-disable @next/next/no-img-element -- the logo roll CSS targets this exact <img class="tlg"> markup */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { COMPANY_LOGOS, COMPANY_SITES, type ExperienceItem } from "@/data/experience";

type TimelineProps = {
  items: ExperienceItem[];
};

/** "Company · Place": the company links to its site when known (the CSS stretches that link over the row). */
function Org({ org }: { org: string }) {
  const [name, ...rest] = org.split(" · ");
  const href = COMPANY_SITES[name];
  if (!href) return org;
  return (
    <>
      <a className="col" href={href} target="_blank" rel="noopener">
        {name} <Icon name="ur" size={12} />
      </a>
      {rest.length ? ` · ${rest.join(" · ")}` : null}
    </>
  );
}

/** Experience timeline. Rows with a company logo get class "tlw" and roll the logo in over the year on hover. */
export default function Timeline({ items }: TimelineProps) {
  return (
    <ol className="tl" data-rvs="">
      {items.map((t) => {
        const logo = COMPANY_LOGOS[t.org.split(" · ")[0]];
        return (
          <li key={`${t.range}-${t.role}`} className={logo ? "tlw" : undefined}>
            <span className="y">
              {logo ? (
                <img
                  className="tlg"
                  src={`/images/logos/${logo}`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
              ) : null}
              <span className="yt">
                {t.year}
                <small>{t.range}</small>
              </span>
            </span>
            <h3>
              {t.role}
              <small>
                <Org org={t.org} />
              </small>
            </h3>
            <p>{t.description}</p>
            {t.workSlug ? (
              <Link className="lk" href={`/work#${t.workSlug}`}>
                Plugins <Icon name="r" size={14} />
              </Link>
            ) : (
              <span></span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
