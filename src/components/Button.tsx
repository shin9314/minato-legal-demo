import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import AppLink from "./AppLink";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "text" | string;
  icon?: boolean;
  className?: string;
  [key: string]: unknown;
};

export default function Button({ href, children, variant = "primary", icon = true, className = "", ...props }: ButtonProps) {
  const classes = `button button-${variant} ${className}`.trim();

  if (href) {
    return (
      <AppLink href={href} className={classes} {...props}>
        <span>{children}</span>
        {icon ? <ArrowRight size={17} aria-hidden="true" /> : null}
      </AppLink>
    );
  }

  return (
    <button className={classes} type="button" {...props}>
      <span>{children}</span>
      {icon ? <ArrowRight size={17} aria-hidden="true" /> : null}
    </button>
  );
}
