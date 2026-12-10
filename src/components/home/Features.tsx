import { features } from "@/data/features";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FeatureCard } from "./FeatureCard";

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-16 bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Platform features" title="Everything You Need to Understand Your APIs"
          description="Eight connected capabilities for organizing, reviewing and reporting on your API infrastructure." />
        <div className="mt-14 grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-4">
          {features.map((f, i) => <FeatureCard key={f.title} feature={f} index={i} />)}
        </div>
      </div>
    </section>
  );
}
