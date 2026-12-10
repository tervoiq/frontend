import { Check } from "lucide-react";
import { plans, PRICE_PLACEHOLDER } from "@/data/pricing";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ScrollButton } from "@/components/common/Button";
import { Blob, Pills } from "@/components/common/Ornaments";

export function Pricing() {
  return (
    <section id="pricing" className="relative scroll-mt-16 overflow-hidden bg-deep py-24 sm:py-32">
      <Blob className="-left-56 top-16 h-[38rem] w-[38rem] text-accent/10" />
      <Pills className="absolute right-8 top-12 text-primary/25" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Plans That Grow With Your API Program"
          align="center"
          description="Start with the essentials and add deeper performance intelligence as your team and services grow."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3 md:items-stretch">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1} className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-2xl border p-7 transition-colors ${
                  plan.highlighted
                    ? "border-primary/60 bg-card shadow-glow ring-1 ring-primary/20"
                    : "border-border bg-card hover:border-primary/40"
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-accent px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-xl font-bold uppercase tracking-tight">
                  {plan.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{plan.tagline}</p>
                {plan.pricing ? (
                  <div className="mt-6 space-y-3">
                    {plan.pricing.map((option) => (
                      <div key={option.plan} className="flex items-baseline justify-between gap-3">
                        <span className="text-sm text-muted-foreground">{option.plan}</span>
                        <span className="text-right">
                          <span className="font-display text-xl font-extrabold text-gradient">
                            {option.monthlyRate}
                          </span>
                          <span className="ml-2 text-xs text-muted-foreground">
                            {option.billed === "Monthly"
                              ? "billed monthly"
                              : `billed ${option.billed}`}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-6 font-display text-3xl font-extrabold">
                    <span className="text-gradient">{plan.priceLabel ?? PRICE_PLACEHOLDER}</span>
                  </p>
                )}
                <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3 text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <ScrollButton
                    to="contact"
                    variant={plan.highlighted ? "primary" : "outline"}
                    className="w-full"
                  >
                    {plan.cta}
                  </ScrollButton>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center font-mono text-[11px] text-muted-foreground">
          Contact us to discuss custom Enterprise pricing tailored to your environment.
        </p>
      </div>
    </section>
  );
}
