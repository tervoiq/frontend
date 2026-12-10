import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Globe } from "lucide-react";
import { Logo } from "./Logo";
import { company, sectionLinks } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-deep">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Tervoiq is an API observability and performance intelligence platform that helps teams organize API inventories,
            request records, performance metrics and incidents in one place.
          </p>
        </div>
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Navigate</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3 text-sm">
            {sectionLinks.map((l) => (
              <li key={l.id}>
                <Link to="/" {...(l.id === "home" ? {} : { hash: l.id })} className="text-muted-foreground hover:text-foreground">{l.label}</Link>
              </li>
            ))}
            <li><Link to="/product" className="font-semibold text-primary hover:text-foreground">Product</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li className="font-semibold text-foreground">{company.name}</li>
            {company.offices.map((office) => (
              <li key={office.label} className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{office.address}</li>
            ))}
            {company.phones.map((phone) => (
              <li key={phone.label} className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={phone.href} className="hover:text-foreground">{phone.value}</a></li>
            ))}
            <li className="flex gap-3"><Globe className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={company.website} target="_blank" rel="noreferrer" className="hover:text-foreground">tervoiq.com</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} {company.name} All rights reserved.</span>
          <span>Founded {company.founded}</span>
        </div>
      </div>
    </footer>
  );
}
