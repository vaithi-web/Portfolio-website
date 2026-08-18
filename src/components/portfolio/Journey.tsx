import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { SectionHeading } from "./Chrome";
import { TIMELINE } from "./data";

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-40 lg:px-10">
      <SectionHeading
        index="04"
        eyebrow="Education & Milestones"
        title={
          <>
            The path so far, <span className="text-aurora">still climbing.</span>
          </>
        }
      />

      <div ref={ref} className="relative pl-10 md:pl-0">
        <div className="absolute top-0 bottom-0 left-[7px] w-px bg-border md:left-1/2 md:-translate-x-1/2" />
        <motion.div
          style={{ scaleY }}
          className="absolute top-0 bottom-0 left-[7px] w-px origin-top bg-secondary md:left-1/2 md:-translate-x-1/2"
        />
        <motion.div
          aria-hidden
          style={{ top: glowY }}
          className="absolute left-[7px] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl md:left-1/2"
        >
          <div className="h-full w-full rounded-full" style={{ background: "var(--aurora-2)" }} />
        </motion.div>

        <div className="flex flex-col gap-12 md:gap-16">
          {TIMELINE.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`relative md:w-1/2 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"}`}
            >
              <span
                className={`absolute top-6 -left-[38px] h-3.5 w-3.5 rounded-full border-2 border-secondary bg-background md:top-8 ${
                  i % 2 ? "md:-left-[7px]" : "md:right-[-7px] md:left-auto"
                }`}
                style={{ boxShadow: "0 0 16px 2px color-mix(in oklab, var(--aurora-2) 70%, transparent)" }}
              />
              <div className="glass sheen rounded-3xl p-7">
                <div
                  className={`flex flex-wrap items-center gap-3 ${i % 2 ? "" : "md:justify-end"}`}
                >
                  <span className="rounded-full border border-secondary/30 px-3 py-1 font-mono text-[10px] tracking-wider text-secondary uppercase">
                    {item.kind}
                  </span>
                  {item.period ? (
                    <span className="text-xs text-muted-foreground">{item.period}</span>
                  ) : null}
                </div>
                <h3 className="font-display mt-4 text-xl leading-snug font-light">{item.title}</h3>
                <p className="mt-1 text-sm text-secondary/80">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}