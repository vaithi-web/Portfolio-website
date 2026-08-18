import { motion } from "framer-motion";
import { SectionHeading } from "./Chrome";
import { SKILL_GROUPS, SKILL_RINGS } from "./data";

function Orbit({ ring, offset }: { ring: (typeof SKILL_RINGS)[number]; offset: number }) {
  const spin = {
    "--dur": `${ring.duration}s`,
    animationDirection: ring.reverse ? "reverse" : "normal",
  } as React.CSSProperties;
  const counter = {
    "--dur": `${ring.duration}s`,
    animationDirection: ring.reverse ? "normal" : "reverse",
  } as React.CSSProperties;

  return (
    <div className="absolute inset-0 motion-safe:animate-[spin-slow_var(--dur)_linear_infinite]" style={spin}>
      {ring.items.map((item, i) => {
        const angle = ((360 / ring.items.length) * i + offset) * (Math.PI / 180);
        const left = 50 + ring.radius * Math.cos(angle);
        const top = 50 + ring.radius * Math.sin(angle);
        return (
          <div
            key={item}
            className="absolute h-0 w-0"
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            <div
              className="motion-safe:animate-[spin-slow_var(--dur)_linear_infinite]"
              style={counter}
            >
              <span className="glass block -translate-x-1/2 -translate-y-1/2 rounded-full px-2.5 py-1 text-[9px] font-medium tracking-wide whitespace-nowrap transition-all duration-300 hover:scale-110 hover:border-secondary/60 hover:text-secondary sm:px-3.5 sm:py-2 sm:text-xs">
                {item}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-40 lg:px-10">
      <SectionHeading
        index="02"
        eyebrow="Capability Core"
        title={
          <>
            The stack, <span className="text-aurora">in orbit.</span>
          </>
        }
        lead="Every technology I work with, arranged around the thing that drives them all."
      />

      <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[620px]"
        >
          {/* HUD rings */}
          {[100, 82, 62, 42].map((size, i) => (
            <div
              key={size}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
              style={{
                width: `${size}%`,
                height: `${size}%`,
                borderColor:
                  i % 2
                    ? "color-mix(in oklab, var(--aurora-2) 22%, transparent)"
                    : "color-mix(in oklab, var(--aurora-1) 26%, transparent)",
                borderStyle: i === 1 ? "dashed" : "solid",
              }}
            />
          ))}

          {/* Core */}
          <div className="absolute top-1/2 left-1/2 flex h-[22%] w-[22%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full">
            <div
              className="absolute inset-0 rounded-full blur-2xl motion-safe:animate-[pulse-core_4s_ease-in-out_infinite]"
              style={{ background: "var(--aurora-1)" }}
            />
            <div className="glass relative flex h-full w-full flex-col items-center justify-center rounded-full text-center">
              <span className="font-display text-lg font-semibold sm:text-2xl">AI</span>
              <span className="text-[8px] tracking-[0.3em] text-muted-foreground uppercase sm:text-[10px]">
                Core
              </span>
            </div>
          </div>

          {SKILL_RINGS.map((ring, i) => (
            <Orbit key={ring.label} ring={ring} offset={i * 22} />
          ))}
        </motion.div>

        <div className="flex flex-col gap-px overflow-hidden rounded-3xl border border-border bg-border">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="bg-background/70 p-6"
            >
              <span className="eyebrow">{group.label}</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}