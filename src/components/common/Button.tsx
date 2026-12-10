import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { scrollToSection, cn } from "@/utils/helpers";

const styles = {
  primary: "bg-gradient-accent text-primary-foreground shadow-glow hover:brightness-110",
  outline: "border border-foreground/25 text-foreground hover:border-primary hover:text-primary",
  ink: "bg-ink text-paper hover:bg-ink/85",
  inkOutline: "border border-ink/25 text-ink hover:border-ink",
};
const base = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

type Variant = keyof typeof styles;
type Common = { children: ReactNode; variant?: Variant; className?: string };

/** Scrolls to a section on the home page. */
export function ScrollButton({ to, children, variant = "primary", className }: Common & { to: string }) {
  return (
    <button type="button" onClick={() => scrollToSection(to)} className={cn(base, styles[variant], className)}>
      {children}
    </button>
  );
}

export function LinkButton({ to, hash, children, variant = "primary", className }: Common & { to: "/" | "/product"; hash?: string }) {
  return (
    <Link to={to} {...(hash ? { hash } : {})} className={cn(base, styles[variant], className)}>
      {children}
    </Link>
  );
}
