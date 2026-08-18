import { Suspense, lazy } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Magnetic, SectionHeading, useReducedMotion } from "./Chrome";
import { PERSON } from "./data";

const GlobeScene = lazy(() => import("./GlobeScene"));

export function Contact() {
  const reduced = useReducedMotion();

  const rows = [
    { icon: Mail, label: "Email", value: PERSON.email, href: `mailto:${PERSON.email}` },
    { icon: Phone, label: "Phone", value: PERSON.phone, href: `tel:${PERSON.phoneHref}` },
    { icon: Linkedin, label: "LinkedIn", value: "vaitheeswaran-kannan", href: PERSON.linkedin },
    { icon: Github, label: "GitHub", value: "vaithi-web", href: PERSON.github },
  ];

  return (
    <section id="contact" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-40 lg:px-10">
      <SectionHeading
        index="05"
        eyebrow="Contact"
        title={
          <>
            Let's build something
            <br />
            <span className="text-aurora">worth remembering.</span>
          </>
        }
      />

      <div className="glass relative grid overflow-hidden rounded-[2.5rem] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[340px] overflow-hidden lg:min-h-[520px]">
          <div
            aria-hidden
            className="absolute inset-0 opacity-70"
            style={{ background: "var(--gradient-aurora)", filter: "blur(70px)" }}
          />
          {!reduced && (
            <ClientOnly fallback={null}>
              <Suspense fallback={null}>
                <GlobeScene />
              </Suspense>
            </ClientOnly>
          )}
          <div className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full border border-border bg-black/40 px-4 py-2 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-secondary" />
            <span className="text-xs text-muted-foreground">{PERSON.location}</span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-10 border-t border-border p-8 md:p-12 lg:border-t-0 lg:border-l">
          <div className="flex flex-col gap-px overflow-hidden rounded-2xl border border-border bg-border">
            {rows.map((r, i) => (
              <motion.a
                key={r.label}
                href={r.href}
                target={r.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group flex items-center justify-between gap-4 bg-background/70 px-6 py-5 transition-colors hover:bg-white/[0.04]"
              >
                <span className="flex items-center gap-4">
                  <r.icon className="h-4 w-4 text-secondary" />
                  <span className="flex flex-col">
                    <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                      {r.label}
                    </span>
                    <span className="text-sm break-all">{r.value}</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-secondary" />
              </motion.a>
            ))}
          </div>

          <div className="flex flex-col gap-5">
            <p className="font-display text-xl leading-relaxed font-light">
              Available for internships, freelance builds and ambitious collaborations.
            </p>
            <Magnetic>
              <a
                href={`mailto:${PERSON.email}?subject=Let's%20work%20together`}
                className="sheen inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground"
                style={{ boxShadow: "var(--shadow-neon)" }}
              >
                Hire Me <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}