import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type SmartLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  /** External link opened in a new tab (target="_blank" rel="noopener"). */
  newTab?: boolean;
  children: ReactNode;
};

/** Internal routes ("/...") render as next/link; mailto:, tel: and external URLs as a plain <a>. */
export default function SmartLink({ href, newTab, children, ...rest }: SmartLinkProps) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...(newTab ? { target: "_blank", rel: "noopener" } : {})} {...rest}>
      {children}
    </a>
  );
}
