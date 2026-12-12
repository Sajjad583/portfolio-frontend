import { FOOTER_NAV, footerConnect } from "@/data/navigation";
import type { SiteInfo } from "@/data/site";
import Icon from "@/components/ui/Icon";
import { ArrowUpIcon } from "./ShellIcons";
import SmartLink from "./SmartLink";
import FooterClock from "./FooterClock";
import FooterMap from "./FooterMap";
import FooterWordmark from "./FooterWordmark";

/** Site footer: pitch, navigation, contact links, Islamabad time + map, legal row, giant wordmark. */
export default function SiteFooter({ site }: { site: SiteInfo }) {
  return (
    <footer className="ft">
      <div className="ftw">
        <div className="ftg">
          <div className="ftp">
            <p>
              Got a site to build, a broken plugin or a platform to move? I reply within <em>24 hours</em>.
            </p>
            <SmartLink className="ftb" href="/contact">
              Start a project <Icon name="ur" size={18} className="ico" />
            </SmartLink>
          </div>
          <div>
            <h4>Navigate</h4>
            {FOOTER_NAV.map((l) => (
              <SmartLink key={l.href} href={l.href}>
                {l.label}
              </SmartLink>
            ))}
          </div>
          <div>
            <h4>Connect</h4>
            {footerConnect(site).map((l) => (
              <SmartLink key={l.href} className="up" href={l.href}>
                {l.label} <Icon name="ur" size={18} className="ico" />
              </SmartLink>
            ))}
          </div>
          <div>
            <h4>Local time</h4>
            <FooterClock timeZone={site.timeZone} />
            <p className="ftz">Islamabad · GMT+5</p>
            <FooterMap place={site.city} />
          </div>
        </div>
        <div className="ftbt">
          <span>{`© 2026 ${site.name}. All rights reserved.`}</span>
          <span>Designed &amp; engineered in Islamabad</span>
          <a className="totop" href="#" aria-label="Back to top">
            <ArrowUpIcon />
          </a>
        </div>
      </div>
      <FooterWordmark name={site.name} />
    </footer>
  );
}
