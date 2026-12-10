import { motion } from "framer-motion";
import type { Feature } from "@/data/features";

const span = { lg: "md:col-span-2 md:row-span-2", md: "md:col-span-2", sm: "" };

export function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: (index % 4) * 0.08, duration: 0.5 }} whileHover={{ y: -4 }}
      className={`group relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50 ${span[feature.size]}`}
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-primary/10 blur-3xl transition-opacity group-hover:opacity-100 md:opacity-0" />
      <div className="relative">
        <div className="flex items-center gap-3">
          <img src={feature.image} alt="" aria-hidden="true" loading="lazy"
            className="h-11 w-11 shrink-0 rounded-xl border border-primary/30 bg-primary/10 object-contain p-1.5" />
          <h3 className={`font-bold uppercase tracking-tight ${feature.size === "lg" ? "text-2xl sm:text-3xl" : "text-lg"}`}>{feature.title}</h3>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
      </div>
    </motion.article>
  );
}
