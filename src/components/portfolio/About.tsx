import { motion } from "framer-motion";
import { Brain, Compass, Layers, Sparkle } from "lucide-react";
import { SectionHeading } from "./Chrome";
import { PERSON } from "./data";

const PILLARS = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    body: "I read papers the way other people read novels. Models, embeddings and reasoning systems are where I want to spend the next decade.",
  },
  {
    icon: Layers,
    title: "Full Stack Engineering",
    body: "From a typed React surface down to the query plan — I like owning the whole path a byte travels before it becomes a pixel.",
  },
  {
    icon: Sparkle,
    title: "Interface Craft",
    body: "Motion, light and restraint. A product should feel expensive before a single word is read.",
  },
  {
    icon: Compass,
    title: "Problem Solving",
    body: "Every project starts with a real friction. If it doesn't remove one, it doesn't ship.",
  },
];

const FACTS = [
  { k: "Based in", v: "Tirunelveli, Tamil Nadu" },
  { k: "Studying", v: "B.Tech Information Technology" },
  { k: "College", v: "PSN Engineering College" },
  { k: "Years", v: "2023 — 2027" },
];

export function About() {
  return (
    <section id="about" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-40 lg:px-10">
      <SectionHeading
        index="01"
        eyebrow="About"
        title={
          <>
            A student by enrolment,
            <br />
            <span className="text-aurora">a builder by instinct.</span>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <motion.article
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="glass sheen relative overflow-hidden rounded-[2rem] p-8 md:p-12"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 -right-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
            style={{ background: "var(--aurora-1)" }}
          />
          <p className="relative font-display text-xl leading-relaxed font-light text-balance md:text-2xl">
            It started with curiosity about how a screen could answer back. That question turned into
            late nights, broken builds, and eventually — products people actually use.
          </p>
          <p className="relative mt-6 leading-relaxed text-muted-foreground">
            {PERSON.objective}
          </p>

          <div className="relative mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {PILLARS.map((p) => (
              <div key={p.title} className="group bg-background/60 p-6 transition-colors hover:bg-white/[0.03]">
                <p.icon className="h-5 w-5 text-secondary transition-transform duration-500 group-hover:-translate-y-1" />
                <h3 className="mt-4 font-display text-base font-medium">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </motion.article>

        <motion.aside
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="glass flex flex-col justify-between gap-8 rounded-[2rem] p-8"
        >
          <div className="flex flex-col gap-6">
            <span className="eyebrow">Profile</span>
            <dl className="flex flex-col gap-5">
              {FACTS.map((f) => (
                <div key={f.k} className="border-b border-border pb-4 last:border-0">
                  <dt className="text-[11px] tracking-[0.24em] text-muted-foreground uppercase">{f.k}</dt>
                  <dd className="mt-1.5 font-display text-base font-light">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-2xl border border-secondary/25 bg-secondary/5 p-5">
            <p className="font-mono text-[11px] tracking-wider text-secondary uppercase">Currently</p>
            <p className="mt-2 text-sm leading-relaxed">
              Training myself toward web development internships — one shipped interface at a time.
            </p>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}