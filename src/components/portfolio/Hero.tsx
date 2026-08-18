import { Suspense, lazy, useEffect, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Sparkles } from "lucide-react";
import portrait from "@/assets/hero-portrait.png";
import resumePdf from "@/assets/vaithi-resume.pdf.pdf.pdf";
import { Magnetic, useReducedMotion } from "./Chrome";
import { PERSON } from "./data";

const HeroScene = lazy(() => import("./HeroScene"));

function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    const complete = text === current;
    const empty = text === "";
    let delay = deleting ? 38 : 72;
    if (complete && !deleting) delay = 1700;
    if (empty && deleting) delay = 260;

    const t = setTimeout(() => {
      if (!deleting && complete) return setDeleting(true);
      if (deleting && empty) {
        setDeleting(false);
        return setIndex((i) => (i + 1) % words.length);
      }
      setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
    }, delay);

    return () => clearTimeout(t);
  }, [text, deleting, index, words]);

  return (
    <span className="text-aurora font-display">
      {text}
      <span className="ml-1 inline-block h-[0.9em] w-[2px] translate-y-[2px] bg-secondary align-middle motion-safe:animate-pulse" />
    </span>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 20 });
  const sy = useSpring(my, { stiffness: 90, damping: 20 });
  const portraitX = useTransform(sx, [-1, 1], [26, -26]);
  const portraitY = useTransform(sy, [-1, 1], [18, -18]);
  const copyX = useTransform(sx, [-1, 1], [-12, 12]);
  const glowX = useTransform(sx, [-1, 1], [-40, 40]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden pt-24 pb-14 md:pb-24"
    >
      {/* static aurora fallback / base wash */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-80 motion-safe:animate-[drift_22s_ease-in-out_infinite]"
        style={{ background: "var(--gradient-aurora)", filter: "blur(70px)" }}
      />

      {!reduced && (
        <ClientOnly fallback={null}>
          <div aria-hidden className="absolute inset-0">
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </div>
        </ClientOnly>
      )}

      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background to-transparent"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-6 md:grid-cols-[1.05fr_0.95fr] md:gap-4 lg:px-10">
        <motion.div
          style={{ x: reduced ? 0 : copyX }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.7, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col gap-6 md:order-1 md:gap-8"
        >
          <div className="glass inline-flex w-fit items-center gap-2 rounded-full px-4 py-2">
            <Sparkles className="h-3.5 w-3.5 text-secondary" />
            <span className="text-[11px] tracking-[0.28em] uppercase">Hello, I'm</span>
          </div>

          <div>
            <h1 className="font-display text-[clamp(2.1rem,8.5vw,6.2rem)] leading-[0.9] font-extralight tracking-[-0.03em]">
              <span className="block">VAITHEESWARAN</span>
              <span className="text-aurora block font-semibold">K</span>
            </h1>
            <p className="mt-4 font-display text-[clamp(1rem,3.2vw,2rem)] font-light tracking-tight md:mt-6">
              <Typewriter words={PERSON.roles} />
            </p>
          </div>

          <p className="hidden max-w-md text-sm leading-relaxed text-muted-foreground sm:block sm:text-base">
            Designing and engineering intelligent, cinematic products from {PERSON.location}.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <Magnetic>
              <a
                href="#projects"
                className="sheen inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-[13px] font-medium text-primary-foreground transition-shadow sm:px-6 sm:py-3.5 sm:text-sm"
                style={{ boxShadow: "var(--shadow-neon)" }}
              >
                Explore Projects <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={resumePdf}
                download
                className="glass sheen inline-flex items-center gap-2 rounded-full px-5 py-3 text-[13px] font-medium sm:px-6 sm:py-3.5 sm:text-sm"
              >
                Download Resume <Download className="h-4 w-4 text-secondary" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-[13px] font-medium transition-colors hover:border-secondary hover:text-secondary sm:px-6 sm:py-3.5 sm:text-sm"
              >
                Hire Me
              </a>
            </Magnetic>
          </div>
        </motion.div>

        <motion.div
          style={{ x: reduced ? 0 : portraitX, y: reduced ? 0 : portraitY }}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 mx-auto w-[min(52vw,260px)] md:order-2 md:w-full md:max-w-[520px]"
        >
          <motion.div
            aria-hidden
            style={{
              x: reduced ? 0 : glowX,
              background:
                "radial-gradient(50% 50% at 50% 45%, color-mix(in oklab, var(--aurora-1) 60%, transparent), transparent 70%)",
            }}
            className="absolute inset-x-6 top-10 bottom-0 rounded-[999px] opacity-70 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute top-6 left-1/2 aspect-square w-[86%] -translate-x-1/2 rounded-full border border-secondary/25 motion-safe:animate-[spin-slow_38s_linear_infinite]"
          />
          <div
            aria-hidden
            className="absolute top-16 left-1/2 aspect-square w-[64%] -translate-x-1/2 rounded-full border border-primary/30"
          />
          <img
            src={portrait}
            width={1024}
            height={1408}
            alt="Vaitheeswaran K, AI Engineer and Full Stack Developer"
            className="relative w-full object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.7)]"
            style={{
              maskImage: "linear-gradient(to bottom, black 76%, transparent 99%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 76%, transparent 99%)",
            }}
          />
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-secondary md:flex"
      >
        <span className="text-[10px] tracking-[0.4em] uppercase">Scroll</span>
        <ArrowDown className="h-4 w-4 motion-safe:animate-[float-y_2.4s_ease-in-out_infinite]" />
      </a>
    </section>
  );
}