import { motion } from "framer-motion";

const trend = [42, 48, 45, 52, 49, 58, 55, 62, 60, 66, 63, 70];
const bars = [62, 80, 55, 90, 72, 95, 68, 84, 77, 88, 70, 92];

export function Sparkline({ data, className = "" }: { data: number[]; className?: string }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${30 - ((v - min) / (max - min || 1)) * 26 - 2}`).join(" ");
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className={className} aria-hidden="true">
      <motion.polyline points={pts} fill="none" className="stroke-primary" strokeWidth="1.6" vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} />
    </svg>
  );
}

/** Compact illustrative dashboard used in the hero. Values are sample data. */
export function DashboardMock() {
  return (
    <div className="relative rounded-2xl border border-border bg-card/80 p-4 shadow-glow backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Sample preview</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[["Registered APIs", "128"], ["Avg latency", "184ms"], ["Availability", "99.2%"]].map(([k, v]) => (
          <div key={k} className="rounded-lg border border-border bg-surface/60 p-3">
            <p className="font-mono text-[10px] uppercase text-muted-foreground">{k}</p>
            <p className="mt-1 font-display text-lg font-bold">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-border bg-surface/60 p-3">
        <div className="flex justify-between font-mono text-[10px] uppercase text-muted-foreground"><span>Request volume</span><span>12 wk</span></div>
        <div className="mt-3 flex h-20 items-end gap-1.5">
          {bars.map((b, i) => (
            <motion.span key={i} className="flex-1 rounded-sm bg-gradient-accent" initial={{ height: 0 }} animate={{ height: `${b}%` }}
              transition={{ delay: 0.6 + i * 0.05, duration: 0.6 }} />
          ))}
        </div>
      </div>
      <div className="mt-3 rounded-lg border border-border bg-surface/60 p-3">
        <p className="font-mono text-[10px] uppercase text-muted-foreground">Latency trend (p95)</p>
        <Sparkline data={trend} className="mt-2 h-10 w-full" />
      </div>
    </div>
  );
}
