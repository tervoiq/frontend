import { Reveal } from "./Reveal";
import { Dashes } from "./Ornaments";

type Props = { eyebrow: string; title: string; description?: string; align?: "left" | "center"; tone?: "light" | "dark"; animate?: boolean };

export function SectionHeading({ eyebrow, title, description, align = "left", tone = "light", animate = true }: Props) {
  const center = align === "center";
  return (
    <Reveal animate={animate} className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] ${center ? "justify-center" : ""} ${tone === "light" ? "text-primary" : "text-accent"}`}>
        <Dashes /> {eyebrow}
      </p>
      <h2 className={`mt-4 text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-5xl ${tone === "light" ? "text-foreground" : "text-ink"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${tone === "light" ? "text-muted-foreground" : "text-ink-muted"}`}>{description}</p>
      )}
    </Reveal>
  );
}
