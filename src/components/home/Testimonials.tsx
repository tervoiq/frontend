import { Quote, Star } from "lucide-react";
import { testimonials } from "@/data/content";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { Blob, Pills } from "@/components/common/Ornaments";

export function Testimonials() {
  return (
    <section id="testimonials" className="relative scroll-mt-16 overflow-hidden bg-deep py-24 sm:py-32">
      <Blob className="-right-56 top-0 h-[36rem] w-[36rem] text-primary/10" />
      <Pills className="absolute left-8 top-12 text-primary/25" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="What teams say" title="Trusted by Teams Who Run APIs" align="center"
          description="A sample of feedback from engineering teams using Tervoiq to organize API knowledge and understand service operations." />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.12} className="h-full">
              <figure className="relative flex h-full flex-col gap-6 rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/50">
                <div className="flex items-center justify-between">
                  <Quote className="h-8 w-8 text-primary/40" />
                  <div className="flex gap-0.5 text-warning" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }).map((_, s) => <Star key={s} className="h-3.5 w-3.5 fill-current" />)}
                  </div>
                </div>
                <blockquote className="text-sm leading-relaxed text-muted-foreground">“{t.quote}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-4 border-t border-border pt-5">
                  <img src={t.avatar} alt={t.name} loading="lazy"
                    className="h-11 w-11 shrink-0 rounded-full object-cover" />
                  <div className="min-w-0">
                    <p className="text-sm font-bold">{t.name}</p>
                    <p className="font-mono text-[11px] text-muted-foreground">{t.role} · {t.company}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
