import Icon from "@/components/ui/Icon";
import { CaptionLine, GiantArrow } from "./ShellIcons";
import SmartLink from "./SmartLink";

type ContactCtaProps = {
  /** Show the "View résumé" button (false on the résumé page). */
  showResume?: boolean;
};

/** Closing "Let's talk" section (.xcta) at the end of each page. Revealed by the shared runtime. */
export default function ContactCta({ showResume = true }: ContactCtaProps) {
  return (
    <section className="xcta" aria-label="Contact">
      <div className="xbar">
        <p className="xlab">Next project</p>
        <p className="xlab xmid">Reply within 24 hours</p>
        <p className="xlab">Islamabad · GMT+5</p>
      </div>
      <div className="xcb">
        <div className="xctop">
          <div className="acts">
            <SmartLink className="btn p inv" href="/contact">
              Get in touch <Icon name="r" size={18} className="ico" />
            </SmartLink>
            {showResume ? (
              <SmartLink className="btn inv2" href="/resume">
                View résumé <Icon name="ur" size={18} className="ico" />
              </SmartLink>
            ) : null}
          </div>
          <div className="xcap">
            <p>
              Have a site that needs
              <br />
              building, fixing or moving?
            </p>
            <CaptionLine />
            <span className="xdot" aria-hidden="true"></span>
          </div>
        </div>
        <SmartLink className="xgiant" href="/contact">
          <span>Let&apos;s talk</span>
          <GiantArrow />
        </SmartLink>
      </div>
    </section>
  );
}
