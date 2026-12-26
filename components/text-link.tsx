import type { ComponentProps } from "react";
import SocialIcon, { type SocialIconName } from "@/components/social-icon";
import { isExternalUrl } from "@/data/portfolio";
import { cn, linkFocus } from "@/lib/utils";

/** Inline link for running text. External URLs open in a new tab. */
export default function TextLink({
  href,
  className,
  icon,
  children,
  ...props
}: ComponentProps<"a"> & { href: string; icon?: SocialIconName }) {
  return (
    <a
      href={href}
      {...(isExternalUrl(href) && {
        target: "_blank",
        rel: "noopener noreferrer",
      })}
      className={cn(
        "font-medium text-foreground underline decoration-border decoration-1 underline-offset-4 transition-colors duration-150 hover:text-status-ink hover:decoration-status-ink",
        linkFocus,
        icon && "whitespace-nowrap",
        className,
      )}
      {...props}
    >
      {icon && (
        // inline-block keeps the underline under the text only
        <span
          aria-hidden="true"
          className="me-1 inline-block align-[-0.15em] [&_svg]:block"
        >
          <SocialIcon name={icon} size={17} />
        </span>
      )}
      {children}
    </a>
  );
}
