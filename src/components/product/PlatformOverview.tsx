import { ArrowLeft } from "lucide-react";
import { LinkButton } from "@/components/common/Button";
import { SectionHeading } from "@/components/common/SectionHeading";
import { features } from "@/data/features";
import heroImage from "@/assets/hero.png";

export function PlatformOverview() {
  return (
    <main className="bg-background">
      <section className="bg-deep bg-grid px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
        <div className="mx-auto max-w-7xl">
          <LinkButton to="/" variant="outline"><ArrowLeft className="h-4 w-4" />Back to Home</LinkButton>
          <div className="mt-10 max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Tervoiq · Platform overview</p>
            <h1 className="mt-4 text-4xl font-extrabold uppercase leading-tight sm:text-6xl">
              A Deeper Perspective on API Performance and Intelligence.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Explore the Tervoiq platform and its approach to API management, request observability,
              performance intelligence, and operational reporting.
            </p>
          </div>
          <div className="mt-10 max-w-3xl">
            <img src={heroImage} alt="Tervoiq platform overview"
              className="w-full rounded-2xl border border-border shadow-glow" />
            <p className="mt-4 text-sm text-muted-foreground">
              Representative interface with sample data, not live monitoring or collected production telemetry.
            </p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <SectionHeading eyebrow="Core capabilities" title="Organize. Review. Understand."
          description="Maintain structured operational records and review the information your team brings together." />
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {features.map(({ image, title, description }) => (
            <article key={title} className="border-t border-border pt-6">
              <div className="flex items-center gap-3">
                <img src={image} alt="" aria-hidden="true" className="h-10 w-10 shrink-0 rounded-lg object-contain" />
                <h2 className="text-xl font-bold">{title}</h2>
              </div>
              <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}