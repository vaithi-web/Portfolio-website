import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { CursorGlow, Loader, SmoothScroll } from "@/components/portfolio/Chrome";
import { Footer } from "@/components/portfolio/Footer";
import { Galary } from "@/components/portfolio/Galary";
import { Hero } from "@/components/portfolio/Hero";
import { Journey } from "@/components/portfolio/Journey";
import { Nav } from "@/components/portfolio/Nav";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";

const TITLE = "Vaitheeswaran K — AI Engineer & Full Stack Developer";
const DESCRIPTION =
  "Portfolio of Vaitheeswaran K, an AI Engineer, Full Stack Developer and Creative UI Designer from Tirunelveli, India — building cinematic, intelligent web products.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background">
      <Loader />
      <SmoothScroll />
      <CursorGlow />
      <Nav />

      {/* grain overlay */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[55] opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Galary />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
