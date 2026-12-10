import { useEffect, useState } from "react";
import { Info } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Sparkline } from "@/components/common/DashboardMock";
import { Reveal } from "@/components/common/Reveal";

const errors = [
  ["4xx client", "bg-warning"],
  ["5xx server", "bg-destructive"],
  ["Timeouts", "bg-primary"],
] as const;
const incidents = [
  ["INC-1042", "payments-api", "SEV-2", "Resolved"],
  ["INC-1041", "auth-service", "SEV-3", "Monitoring"],
  ["INC-1039", "orders-api", "SEV-1", "Resolved"],
  ["INC-1037", "catalog-svc", "SEV-3", "Open"],
];
const initialLatency = [210, 198, 220, 205, 190, 188, 196, 182, 178, 185, 172, 168, 175, 164];
const initialAvailability = [
  99.9, 99.8, 98.7, 99.9, 99.5, 100, 99.1, 99.9, 99.7, 97.9, 99.8, 99.9, 100, 99.6,
];

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const drift = (v: number, amount: number, min: number, max: number) =>
  clamp(v + (Math.random() * 2 - 1) * amount, min, max);
const roll = (series: number[], next: number) => [...series.slice(1), next];

export function DashboardPreview() {
  const [apis, setApis] = useState(128);
  const [requests, setRequests] = useState(4.2);
  const [latency, setLatency] = useState(184);
  const [availability, setAvailability] = useState(99.2);
  const [latencyHistory, setLatencyHistory] = useState(initialLatency);
  const [availabilityHistory, setAvailabilityHistory] = useState(initialAvailability);
  const [errorShares, setErrorShares] = useState([62, 23, 15]);

  useEffect(() => {
    const id = setInterval(() => {
      setApis((v) => clamp(v + (Math.random() < 0.15 ? 1 : 0), 120, 145));
      setRequests((v) => drift(v, 0.25, 3.4, 5.1));
      setLatency((v) => drift(v, 9, 145, 220));
      setAvailability((v) => drift(v, 0.15, 98.2, 100));

      setLatencyHistory((series) =>
        roll(series, drift(series[series.length - 1] ?? 180, 12, 145, 225)),
      );
      setAvailabilityHistory((series) =>
        roll(series, drift(series[series.length - 1] ?? 99.5, 0.35, 96.5, 100)),
      );

      setErrorShares(([a = 62, b = 23, c = 15]) => {
        const next = [drift(a, 3, 48, 76), drift(b, 2, 14, 34), drift(c, 2, 8, 24)];
        const total = next.reduce((sum, n) => sum + n, 0);
        const scaled = next.map((n) => Math.round((n / total) * 100));
        scaled[2] = 100 - (scaled[0] ?? 0) - (scaled[1] ?? 0);
        return scaled;
      });
    }, 1600);
    return () => clearInterval(id);
  }, []);

  const metrics = [
    { k: "Total Registered APIs", v: Math.round(apis).toString(), d: "+6 this month" },
    { k: "Request Volume", v: `${requests.toFixed(1)}M`, d: "recorded, last 30d" },
    { k: "Avg Recorded Latency", v: `${Math.round(latency)} ms`, d: "p50 across services" },
    { k: "Availability Observed", v: `${availability.toFixed(2)}%`, d: "30-day window" },
  ];

  return (
    <section className="relative bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Interface preview"
          title="Your API Operations, At a Glance"
          description="A representative look at how recorded API information is organized and reviewed inside Tervoiq."
        />
        <Reveal className="mt-12">
          <div className="rounded-3xl border border-border bg-card p-4 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/10 px-4 py-2.5 text-xs text-primary">
                <Info className="mt-0.5 h-4 w-4 shrink-0" /> Illustrative preview with sample data,
                not live monitoring or real production telemetry.
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Live sample · updating
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {metrics.map((m) => (
                <div key={m.k} className="rounded-xl border border-border bg-surface/60 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {m.k}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold tabular-nums transition-all duration-500 sm:text-3xl">
                    {m.v}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-accent">{m.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 grid gap-3 lg:grid-cols-3">
              <div className="rounded-xl border border-border bg-surface/60 p-4 lg:col-span-2">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  <span>Performance trend · p95 latency (ms)</span>
                  <span className="text-accent tabular-nums">
                    {Math.round(latencyHistory[latencyHistory.length - 1] ?? 0)} ms
                  </span>
                </div>
                <Sparkline data={latencyHistory} className="mt-4 h-36 w-full" />
              </div>
              <div className="rounded-xl border border-border bg-surface/60 p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Error distribution
                </p>
                <div className="mt-5 space-y-4">
                  {errors.map(([l, c], i) => {
                    const p = errorShares[i] ?? 0;
                    return (
                      <div key={l}>
                        <div className="flex justify-between text-sm">
                          <span>{l}</span>
                          <span className="font-mono tabular-nums transition-all duration-500">
                            {p}%
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 rounded-full bg-background">
                          <div
                            className={`h-2 rounded-full transition-[width] duration-700 ease-out ${c}`}
                            style={{ width: `${p}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="mt-3 grid gap-3 lg:grid-cols-3">
              <div className="rounded-xl border border-border bg-surface/60 p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Availability observations · 14 days
                </p>
                <div className="mt-5 flex gap-1">
                  {availabilityHistory.map((a, i) => (
                    <span
                      key={i}
                      title={`${a.toFixed(1)}%`}
                      className={`h-10 flex-1 rounded-sm transition-colors duration-700 ${a >= 99.5 ? "bg-accent" : a >= 99 ? "bg-warning" : "bg-destructive"}`}
                    />
                  ))}
                </div>
              </div>
              <div className="overflow-x-auto rounded-xl border border-border bg-surface/60 p-4 lg:col-span-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Recent incident records
                </p>
                <table className="mt-3 w-full min-w-[420px] text-left text-sm">
                  <thead className="font-mono text-[10px] uppercase text-muted-foreground">
                    <tr>
                      <th className="py-2">ID</th>
                      <th>Service</th>
                      <th>Severity</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {incidents.map(([id, s, sev, st]) => (
                      <tr key={id} className="border-t border-border">
                        <td className="py-2.5 font-mono text-xs">{id}</td>
                        <td>{s}</td>
                        <td>
                          <span
                            className={`rounded px-2 py-0.5 font-mono text-[10px] ${sev === "SEV-1" ? "bg-destructive/20 text-destructive" : "bg-warning/15 text-warning"}`}
                          >
                            {sev}
                          </span>
                        </td>
                        <td className="text-muted-foreground">{st}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
