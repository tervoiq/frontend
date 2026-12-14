import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Activity,
  CircleGauge,
  ClipboardCheck,
  Clock3,
  Layers3,
  ShieldCheck,
  Waypoints,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { features, workflow } from "@/data/features";

const portalUrl = "http://portal.tervoiq.com";

const operatingSignals = [
  { label: "Latency", value: "p50 · p95 · p99", icon: Clock3 },
  { label: "Reliability", value: "Errors · timeouts", icon: Activity },
  { label: "Ownership", value: "Service · endpoint", icon: Waypoints },
];

const roadmap = [
  {
    phase: "Today",
    title: "A clear operational foundation",
    detail: "Bring API inventories, endpoints, request records, performance observations and incident follow-up into one workspace.",
    status: "Current platform",
  },
  {
    phase: "Next",
    title: "Deeper performance intelligence",
    detail: "Expand high-volume telemetry analysis, percentile drift detection, related-error grouping and historical comparisons.",
    status: "Planned direction",
  },
  {
    phase: "Future",
    title: "Accelerated and assisted operations",
    detail: "Evaluate GPU-accelerated data processing and specialized models for incident context, explanations and reliability reporting.",
    status: "Research roadmap",
  },
];

const nvidiaStack = [
  { name: "RAPIDS · cuDF · cuML", role: "Accelerated telemetry analysis and model exploration" },
  { name: "CUDA Toolkit", role: "GPU computing foundation for high-throughput workloads" },
  { name: "NeMo Framework", role: "Specialized incident and reliability language models" },
  { name: "NVIDIA NIM", role: "Portable, optimized model inference services" },
  { name: "Triton Inference Server", role: "Concurrent model serving and workload orchestration" },
];

export function PlatformOverview() {
  return (
    <main className="overflow-hidden bg-background">
      <section className="relative isolate bg-deep bg-grid px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36">
        <div className="mx-auto max-w-4xl text-center">
          <div className="relative z-10">
            <p className="mx-auto inline-flex items-center gap-3 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Tervoiq core · API operations
            </p>
            <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold uppercase leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              Make every API <span className="text-gradient">easier to understand.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Tervoiq core gives engineering teams one place to organize services, review performance signals, follow incidents and turn operational history into clearer decisions.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href={portalUrl} className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                Open Tervoiq core <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#capabilities" className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/25 px-6 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                Explore capabilities <ArrowDown className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-4 border-t border-border pt-6">
              {operatingSignals.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-4 w-4 text-accent" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{label}</p>
                    <p className="mt-1 text-sm font-semibold">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading animate={false} eyebrow="From inventory to insight" title="A shared operating picture for your APIs" description="Keep the context around each service close to the signals and work that matter to the team." />
        <div className="mt-12 grid gap-4 md:grid-cols-5">
          {workflow.map((item, index) => (
            <Reveal animate={false} key={item.step}>
              <article className="group h-full rounded-2xl border border-border bg-card/60 p-5 transition-colors hover:border-primary/50">
                <p className="font-mono text-xs tracking-widest text-primary">{item.step}</p>
                <h3 className="mt-5 text-lg font-bold leading-snug">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                {index < workflow.length - 1 && <ArrowRight className="mt-5 hidden h-4 w-4 text-accent md:block" aria-hidden="true" />}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="capabilities" className="scroll-mt-20 bg-deep px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading animate={false} eyebrow="Core capabilities" title="The details that keep services moving" description="Tervoiq core brings everyday API operations into a connected workspace—from the service catalog to access history." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, image, title, description }) => (
              <Reveal animate={false} key={title}>
                <article className="h-full rounded-2xl border border-border bg-card/55 p-5 transition-transform duration-300 hover:-translate-y-1 hover:border-primary/40">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                    <img src={image} alt="" aria-hidden="true" className="h-9 w-9 object-contain opacity-80" />
                  </div>
                  <h3 className="mt-6 text-lg font-bold leading-snug">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <SectionHeading animate={false} eyebrow="When performance shifts" title="Move from a spike to a shared explanation" description="Bring service ownership, latency patterns and incident context into the same conversation, so teams can see what changed and decide what to do next." />
          <ul className="mt-8 space-y-4">
            {[
              "Compare p50, p95 and p99 latency across services and time windows.",
              "Review 4xx, 5xx and timeout bursts alongside the affected endpoints.",
              "Connect incident notes with request and event history for follow-up.",
            ].map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{item}</li>)}
          </ul>
        </div>
        <Reveal animate={false}>
          <div className="rounded-3xl border border-border bg-deep p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div><p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Operational review</p><h3 className="mt-3 text-2xl font-bold">See the service story</h3></div>
              <CircleGauge className="h-7 w-7 text-accent" />
            </div>
            <div className="mt-8 space-y-4">
              {[
                { name: "payments-api", tag: "Latency drift", detail: "p95 increased · compare recent windows", color: "border-warning/40 bg-warning/5" },
                { name: "auth-service", tag: "Error burst", detail: "5xx activity · review incident history", color: "border-destructive/40 bg-destructive/5" },
                { name: "orders-api", tag: "Service context", detail: "Owner, version and environment details", color: "border-primary/30 bg-primary/5" },
              ].map((row) => (
                <div key={row.name} className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${row.color}`}>
                  <div><p className="font-semibold">{row.name}</p><p className="mt-1 text-xs text-muted-foreground">{row.detail}</p></div>
                  <span className="w-fit rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{row.tag}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Illustrative examples only. Actual signals depend on configured data and available integrations.</p>
          </div>
        </Reveal>
      </section>

      <section className="bg-paper px-5 py-20 text-ink sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading animate={false} tone="dark" eyebrow="Built to get more useful over time" title="A scale path with a clear purpose" description="Start with a dependable operational foundation, then grow toward deeper analysis and assisted incident understanding as needs and infrastructure evolve." />
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-ink/10 bg-white/60 p-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
              <p className="text-sm leading-relaxed text-ink-muted"><strong className="text-ink">Roadmap note:</strong> GPU acceleration, model training and NVIDIA SDK integrations below are planned exploration, not claims about current production capabilities.</p>
            </div>
          </div>
          <div className="space-y-4">
            {roadmap.map((item) => (
              <Reveal animate={false} key={item.phase}>
                <article className="grid gap-4 rounded-2xl border border-ink/10 bg-white/70 p-5 sm:grid-cols-[100px_1fr] sm:p-6">
                  <div><span className="inline-flex rounded-full bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-paper">{item.phase}</span><p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-teal-800">{item.status}</p></div>
                  <div><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.detail}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-14 max-w-7xl border-t border-ink/10 pt-8">
          <div className="flex items-center gap-3"><Layers3 className="h-5 w-5 text-teal-800" /><h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">Potential NVIDIA technology paths · planned</h3></div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {nvidiaStack.map((item) => <div key={item.name} className="rounded-xl border border-ink/10 bg-white/50 p-4"><p className="text-sm font-bold">{item.name}</p><p className="mt-2 text-xs leading-relaxed text-ink-muted">{item.role}</p></div>)}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 rounded-3xl border border-primary/20 bg-primary/5 p-7 sm:p-10 md:flex-row md:items-center">
          <div><p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Take a closer look</p><h2 className="mt-3 max-w-2xl text-3xl font-extrabold uppercase leading-tight sm:text-4xl">Bring your API operations into focus.</h2><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">Open the Tervoiq core portal to explore the product experience.</p></div>
          <a href={portalUrl} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Open the live product <ArrowUpRight className="h-4 w-4" /></a>
        </div>
      </section>
    </main>
  );
}
