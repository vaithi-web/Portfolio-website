import { useMemo } from "react";
import { ArrowUp } from "lucide-react";
import { PERSON } from "./data";

export function Footer() {
  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: (i * 37) % 100,
        delay: (i % 9) * 0.7,
        duration: 7 + (i % 5) * 2.2,
        size: i % 3 === 0 ? 3 : 2,
      })),
    [],
  );

  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute bottom-0 rounded-full bg-secondary/50 motion-safe:animate-[float-y_var(--d)_ease-in-out_infinite]"
            style={
              {
                left: `${p.left}%`,
                bottom: `${(i % 6) * 14}%`,
                width: p.size,
                height: p.size,
                "--d": `${p.duration}s`,
                animationDelay: `${p.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-6 py-14 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Vaitheeswaran K</p>
            <p className="font-display mt-2 text-2xl font-light">
              AI Engineer · Full Stack Developer · Creative UI Designer
            </p>
          </div>
          <a
            href="#top"
            className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs tracking-[0.2em] uppercase transition-colors hover:text-secondary"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} {PERSON.name}. Crafted with intent.</span>
          <span className="font-mono">{PERSON.location}</span>
        </div>
      </div>
    </footer>
  );
}