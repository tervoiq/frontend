import { ArrowRight, ChevronDown } from "lucide-react";
import { LinkButton, ScrollButton } from "@/components/common/Button";
import { Blob, Dashes, Pills } from "@/components/common/Ornaments";
import heroImage from "@/assets/hero.png";

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-deep pt-28 pb-20 sm:pt-36 lg:min-h-screen">
      <Blob className="-right-40 -top-24 -z-10 h-[46rem] w-[46rem] text-primary/15 blur-2xl" />
      <Blob className="-bottom-60 -left-40 -z-10 h-[36rem] w-[36rem] text-accent/10 blur-2xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-3 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> API Observability & Performance Intelligence
          </p>
          <h1 className="mt-7 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-7xl">
            Gain Complete <span className="text-gradient">Visibility</span> Into Your APIs.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Understand API performance, organize request activity, track incidents, and gain meaningful insights into your service
            operations through one centralized observability platform.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <LinkButton to="/product">Explore Platform <ArrowRight className="h-4 w-4" /></LinkButton>
            <ScrollButton to="features" variant="outline">Discover Features</ScrollButton>
          </div>
          <Dashes className="mt-12 text-muted-foreground/50" />
        </div>
        <div className="relative translate-x-8 lg:translate-x-24">
          <Pills className="absolute -top-10 right-4 text-primary/40" />
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span key={i} className="absolute inset-0 rounded-full border-2 border-primary/40 animate-hero-ring"
                style={{ animationDelay: `${i * 1.5}s` }} />
            ))}
          </div>
          <img src={heroImage} alt="Tervoiq platform overview" className="relative z-10 w-full object-contain" />
        </div>
      </div>
      <button type="button" aria-label="Scroll to introduction" onClick={() => document.getElementById("welcome")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground hover:text-primary lg:block">
        <ChevronDown className="h-6 w-6" />
      </button>
    </section>
  );
}
