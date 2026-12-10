import { ArrowRight, Layers, MapPin, Target, Users } from "lucide-react";
import { company } from "@/data/navigation";
import { LinkButton } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { Blob, Dashes } from "@/components/common/Ornaments";

const values = [
  {
    icon: Layers,
    title: "Structured by default",
    text: "Every API, endpoint and owner has a clear, consistent place in one shared registry.",
  },
  {
    icon: Users,
    title: "Built for engineering teams",
    text: "Records that engineers, analysts and managers can all review with confidence.",
  },
  {
    icon: Target,
    title: "Focused on clarity",
    text: "Organize and understand operational knowledge instead of adding more noise.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-16 overflow-hidden bg-paper py-24 text-ink sm:py-32"
    >
      <div className="absolute inset-0 bg-grid-ink" />
      <Blob className="-right-48 top-16 h-[38rem] w-[38rem] text-primary/20" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <Dashes className="text-ink/40" />
            <h2 className="mt-6 text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl">
              About <span className="text-gradient">Tervoiq</span>
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-muted">
              {company.name} was founded on {company.founded}. We build software that gives
              engineering teams a trustworthy, shared picture of their APIs, services and
              operational performance.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-ink-muted">
              Tervoiq brings API registries, request records, performance observations and incident
              history together, so teams can review what happened, understand why, and plan what
              comes next, without scattered spreadsheets or guesswork.
            </p>
            <div className="mt-8">
              <LinkButton to="/product" variant="ink">
                Explore the Platform <ArrowRight className="h-4 w-4" />
              </LinkButton>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="rounded-3xl bg-ink p-8 text-paper shadow-xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                Company details
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-paper/10 pb-4">
                  <dt className="text-paper/60">Legal name</dt>
                  <dd className="text-right font-semibold">{company.name}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 border-b border-paper/10 pb-4">
                  <dt className="text-paper/60">Founded</dt>
                  <dd className="font-semibold">{company.founded}</dd>
                </div>
                {company.offices.map((office) => (
                  <div key={office.label} className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <dt className="text-paper/60">{office.label}</dt>
                      <dd className="mt-1 font-semibold leading-relaxed">{office.address}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <div className="flex h-full gap-4 rounded-2xl border border-ink/10 bg-ink/[0.04] p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-paper">
                  <v.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold uppercase tracking-tight">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{v.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
