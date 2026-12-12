import type { SocialLink } from "@/data/navigation";
import { SocialIcon } from "./ShellIcons";
import SmartLink from "./SmartLink";

/** Email / WhatsApp / LinkedIn icon links (header ".soc" and menu ".mns"). */
export default function SocialLinks({ links }: { links: SocialLink[] }) {
  return links.map((s) => (
    <SmartLink key={s.label} href={s.href} newTab={s.newTab} aria-label={s.label} title={s.label}>
      <SocialIcon icon={s.icon} />
    </SmartLink>
  ));
}
