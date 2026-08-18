import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { SectionHeading } from "./Chrome";
import { PROJECTS } from "./data";

function ProjectCard({ project, i }: { project: (typeof PROJECTS)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sry = useSpring(ry, { stiffness: 160, damping: 18 });
  const rotateX = useTransform(srx, (v) => `${v}deg`);
  const rotateY = useTransform(sry, (v) => `${v}deg`);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1200 }}
    >
      <motion.article
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          const el = ref.current;
          if (!el) return;
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          ry.set(px * 10);
          rx.set(-py * 8);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
        className="glass sheen group relative grid overflow-hidden rounded-[2rem] md:grid-cols-[1.05fr_0.95fr]"
      >
        {/* animated preview panel or video/image */}
        <div className="relative min-h-[260px] overflow-hidden border-b border-border md:min-h-[380px] md:border-r md:border-b-0">
          {"video" in project && project.video ? (
            <iframe
              src={project.video}
              title={project.title}
              className="h-full w-full"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          ) : "image" in project && project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <>
              <div className={`absolute inset-0 bg-gradient-to-br ${project.hue}`} />
              <div
                aria-hidden
                className="absolute inset-0 opacity-60 motion-safe:animate-[drift_18s_ease-in-out_infinite]"
                style={{ background: "var(--gradient-aurora)", filter: "blur(50px)" }}
              />
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.18]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
                  backgroundSize: "42px 42px",
                  maskImage: "radial-gradient(70% 70% at 50% 50%, black, transparent)",
                }}
              />
              <div className="absolute inset-6 flex flex-col justify-between md:inset-8">
                <span className="font-mono text-xs text-secondary">{project.index}</span>
                <div
                  className="rounded-xl border border-white/15 bg-black/30 p-4 backdrop-blur-md transition-transform duration-700 group-hover:-translate-y-2"
                  style={{ transform: "translateZ(40px)" }}
                >
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="h-1.5 w-3/4 rounded-full bg-white/25" />
                    <div className="h-1.5 w-1/2 rounded-full bg-secondary/50" />
                    <div className="h-1.5 w-2/3 rounded-full bg-white/15" />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col justify-between gap-8 p-8 md:p-10">
          <div>
            <span className="eyebrow">{project.tagline}</span>
            <h3 className="font-display mt-3 text-3xl leading-tight font-light md:text-4xl">
              {project.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] tracking-wide"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.features.map((f) => (
                <span key={f} className="text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Live Demo <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm transition-colors hover:border-secondary hover:text-secondary"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-40 lg:px-10">
      <SectionHeading
        index="03"
        eyebrow="Selected Work"
        title={
          <>
            Things I built,
            <br />
            <span className="text-aurora">and shipped.</span>
          </>
        }
      />
      <div className="flex flex-col gap-8">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.title} project={p} i={i} />
        ))}
      </div>
    </section>
  );
}