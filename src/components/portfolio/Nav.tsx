import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-secondary"
      />
      <header className="fixed inset-x-0 top-0 z-[65] px-4 pt-4 sm:px-6">
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
            scrolled ? "glass" : "border border-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-3">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary/25">
              <span className="font-display text-xs font-semibold tracking-tight">VK</span>
              <span className="absolute inset-0 rounded-full border border-secondary/40 motion-safe:animate-[spin-slow_10s_linear_infinite]" />
            </span>
            <span className="hidden text-xs tracking-[0.3em] text-muted-foreground uppercase sm:block">
              Vaitheeswaran
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-xs tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="rounded-full border border-secondary/40 px-4 py-2 text-xs tracking-[0.18em] text-secondary uppercase transition-colors hover:bg-secondary hover:text-secondary-foreground"
          >
            Hire Me
          </a>
        </nav>
      </header>
    </>
  );
}