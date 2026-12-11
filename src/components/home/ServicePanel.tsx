import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { pad2, type HomeService } from "@/data/home";

type ServicePanelProps = {
  service: HomeService;
  /** Zero-based position; the first panel starts open. */
  index: number;
  total: number;
};

/** One expanding service panel (a.sp) in the .sp4 strip. */
export default function ServicePanel({ service: s, index, total }: ServicePanelProps) {
  return (
    <Link className={index === 0 ? "sp on" : "sp"} href={s.href}>
      <span className="spt">
        <span>{`Service ${pad2(index + 1)} / ${pad2(total)}`}</span>
        <span className="spa" aria-hidden="true">
          <Icon name="ur" size={16} />
        </span>
      </span>
      <span className="spv" aria-hidden="true">
        {s.title}
      </span>
      <span className="spc">
        <span className="sph">{s.title}</span>
        <span className="spd">{s.desc}</span>
        <span className="sptags">
          {s.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </span>
        <span className="spl">
          {`See it in ${s.example}`}
          <Icon name="r" size={16} />
        </span>
      </span>
      <span className="spn" aria-hidden="true">
        {pad2(index + 1)}
      </span>
    </Link>
  );
}
