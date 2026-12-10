import { Reveal } from "@/components/common/Reveal";
import { Blob, Dashes, Pills } from "@/components/common/Ornaments";
import managementImage from "@/assets/Centralized API Management.png";
import intelligenceImage from "@/assets/Performance Intelligence.png";
import observabilityImage from "@/assets/Operational Observability.png";

const pillars = [
  {
    image: managementImage,
    n: "01",
    title: "Centralized API Management",
    text: "One registry for APIs, services, endpoints and owners, with no more scattered spreadsheets.",
  },
  {
    image: intelligenceImage,
    n: "02",
    title: "Performance Intelligence",
    text: "Structured latency, throughput and error records you can compare over time.",
  },
  {
    image: observabilityImage,
    n: "03",
    title: "Operational Observability",
    text: "Incidents, availability observations and reports gathered in a single view.",
  },
];

export function Welcome() {
  return (
    <section id="welcome" className="relative overflow-hidden bg-paper py-24 text-ink sm:py-32">
      <div className="absolute inset-0 bg-grid-ink" />
      <Blob className="-right-56 top-10 h-[40rem] w-[40rem] text-primary" />
      <Pills className="absolute left-8 top-10 text-ink/30" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <Dashes className="text-ink/40" />
          <h2 className="mt-6 text-5xl font-extrabold uppercase leading-[0.92] tracking-tight sm:text-7xl">
            Welcome
            <br />
            to Tervoiq
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-muted">
            Tervoiq helps engineering teams organize API information, review request activity,
            maintain performance records and improve operational visibility, so everyone works from
            the same, trustworthy picture of their services.
          </p>
        </Reveal>
        <div className="relative space-y-5">
          {pillars.map((p, i) => (
            <Reveal
              key={p.n}
              delay={i * 0.12}
              className={i === 1 ? "lg:ml-14" : i === 2 ? "lg:ml-28" : ""}
            >
              <div className="group grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-2xl bg-ink p-6 text-paper shadow-xl transition-transform hover:-translate-y-1">
                <img
                  src={p.image}
                  alt=""
                  aria-hidden="true"
                  className="h-14 w-14 rounded-xl bg-gradient-accent object-contain p-2"
                />
                <div className="min-w-0">
                  <p className="font-mono text-xs text-primary">{p.n}</p>
                  <h3 className="mt-1 text-lg font-bold uppercase tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper/70">{p.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
