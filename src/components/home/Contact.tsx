import { ArrowRight, Globe, MapPin, Phone, Send } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import { company } from "@/data/navigation";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { LinkButton } from "@/components/common/Button";
import { Blob } from "@/components/common/Ornaments";

type Channel = {
  icon: LucideIcon;
  label: string;
  items: {
    label?: string;
    value: string;
    href?: string;
  }[];
  external?: boolean;
};

const channels: Channel[] = [
  {
    icon: Phone,
    label: "Contact numbers",
    items: company.phones.map((phone) => ({
      label: phone.label,
      value: phone.value,
      href: phone.href,
    })),
  },
  {
    icon: MapPin,
    label: "Our offices",
    items: company.offices.map((office) => ({
      label: office.label,
      value: office.address,
    })),
  },
  {
    icon: Globe,
    label: "Online",
    items: [{ value: "tervoiq.com", href: company.website }],
    external: true,
  },
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Tervoiq inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:info@tervoiq.com?subject=${subject}&body=${body}`;
    setStatus("sent");
    form.reset();
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-16 overflow-hidden bg-background py-24 sm:py-32"
    >
      <Blob className="-left-56 bottom-0 h-[36rem] w-[36rem] text-accent/10" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's Talk About Your APIs"
          align="center"
          description="Reach the Tervoiq team to learn how the platform fits your services, or to arrange a walkthrough for your engineering group."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((channel, i) => (
            <Reveal key={channel.label} delay={i * 0.1} className="h-full">
              <div className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/50">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-accent text-primary-foreground">
                  <channel.icon className="h-5 w-5" />
                </span>
                <div className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    {channel.label}
                  </p>
                  {channel.items.map((item) => (
                    <div key={item.label ?? item.value}>
                      {item.label && (
                        <p className="mb-1 text-xs text-muted-foreground">{item.label}</p>
                      )}
                      {item.href ? (
                        <a
                          href={item.href}
                          {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})}
                          className="block text-lg font-semibold leading-snug hover:text-primary"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-lg font-semibold leading-snug">{item.value}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6">
          <div className="grid gap-6 rounded-3xl border border-primary/30 bg-primary/10 p-8 sm:p-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h3 className="text-2xl font-bold uppercase tracking-tight">Send us a message</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Tell us about your APIs and what you want to monitor. We’ll get back to you to plan
                the right setup.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton to="/product">
                  Explore Platform <ArrowRight className="h-4 w-4" />
                </LinkButton>
                <a
                  href={company.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/25 px-6 py-3 text-sm font-semibold transition-all hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <Phone className="h-4 w-4" /> {company.phone}
                </a>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm">
                  <span className="font-medium text-foreground">Name</span>
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="h-11 w-full rounded-xl border border-border bg-background/60 px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  />
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="font-medium text-foreground">Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="h-11 w-full rounded-xl border border-border bg-background/60 px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  />
                </label>
              </div>
              <label className="grid gap-2 text-sm">
                <span className="font-medium text-foreground">Message</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="How can we help?"
                  className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                />
              </label>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Send message <Send className="h-4 w-4" />
                </button>
                {status === "sent" && (
                  <p className="text-sm text-muted-foreground">
                    Your email client should open with the message.
                  </p>
                )}
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
