import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { sectionLinks } from "@/data/navigation";
import { useActiveSection, useScrollPosition } from "@/hooks/use-scroll-position";
import { scrollToSection, cn } from "@/utils/helpers";

const ids = sectionLinks.map((l) => l.id);

export function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const isProduct = pathname === "/product";
  const scrolled = useScrollPosition() > 24;
  const active = useActiveSection(ids, isHome);
  const [open, setOpen] = useState(false);

  const linkClass = (id: string) =>
    cn(
      "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
      isHome && active === id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
    );

  const renderLink = (id: string, label: string, mobile = false) =>
    isHome ? (
      <button
        key={id}
        type="button"
        onClick={() => { setOpen(false); scrollToSection(id); }}
        className={mobile ? "py-3 text-left text-lg font-semibold" : linkClass(id)}
        aria-current={active === id ? "true" : undefined}
      >
        {label}
        {!mobile && active === id && (
          <motion.span layoutId="nav-dot" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-accent" />
        )}
      </button>
    ) : (
      <Link key={id} to="/" {...(id === "home" ? {} : { hash: id })} onClick={() => setOpen(false)}
        className={mobile ? "py-3 text-lg font-semibold" : linkClass(id)}>
        {label}
      </Link>
    );

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300",
      scrolled || open ? "border-b border-border bg-deep/85 backdrop-blur-xl" : "bg-transparent")}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <Link to="/" aria-label="Tervoiq home" onClick={() => isHome && scrollToSection("home")}><Logo /></Link>
        <div className="hidden items-center gap-1 md:flex">
          {sectionLinks.map((l) => renderLink(l.id, l.label))}
        </div>
        <div className="flex items-center gap-2">
          <Link to="/product" className={cn("hidden items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold transition-all md:inline-flex",
            isProduct ? "bg-foreground text-background" : "bg-gradient-accent text-primary-foreground shadow-glow hover:brightness-110")}>
                Tervoiq core <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-border md:hidden"
            aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border md:hidden">
            <div className="flex flex-col px-5 py-4">
              {sectionLinks.map((l) => renderLink(l.id, l.label, true))}
              <Link to="/product" onClick={() => setOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-accent px-5 py-3 font-semibold text-primary-foreground">
            Tervoiq core <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
