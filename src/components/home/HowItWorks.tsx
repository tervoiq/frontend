import { motion } from "framer-motion";
import { workflow } from "@/data/features";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Blob } from "@/components/common/Ornaments";

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-deep py-24 sm:py-32">
      <Blob className="-left-64 bottom-0 h-[40rem] w-[40rem] text-accent/10" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="How it works" title="From Registry to Reports in Five Steps" align="center"
          description="Your team maintains the records; Tervoiq keeps them structured, connected and easy to review." />
        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-border lg:block" />
          <motion.div className="absolute left-0 top-7 hidden h-px bg-gradient-accent lg:block" initial={{ width: 0 }}
            whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeInOut" }} />
          <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {workflow.map((w, i) => (
              <motion.li key={w.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.2 }} className="relative grid grid-cols-[auto_minmax(0,1fr)] gap-5 lg:block">
                <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border-2 border-primary bg-deep font-mono text-sm font-bold text-primary">{w.step}</span>
                <div className="lg:mt-6">
                  <h3 className="text-base font-bold uppercase leading-snug tracking-tight">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
