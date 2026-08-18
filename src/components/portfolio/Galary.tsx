import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BadgeCheck, Sparkles } from "lucide-react";
import { SectionHeading } from "./Chrome";
import AICourseImage from "@/assets/AI Course.jpg";
import DataAnalyticsImage from "@/assets/Data Analytics Coruse.jpg";
import DataAnalyticsValueAdderImage from "@/assets/Data Analytics value adder Coruse.jpg";
import GENAIImage from "@/assets/GEN AI Workshop.jpg";
import MachineLearningImage from "@/assets/Machine Learing Course.jpg";
import SymposiumImage from "@/assets/Sysmposim Certificate.jpg";

type Certificate = {
  title: string;
  issuer: string;
  date: string;
  description: string;
  badge: string;
  hue: string;
  image: string;
  link?: string;
};

export const CERTIFICATES: Certificate[] = [
  {
    title: "Gen AI Workshop",
    issuer: "Vetri Technology Solutions",
    date: "July 11, 2024",
    description: "Participation certificate for the Gen AI Workshop focused on foundational AI tools and applied workflows.",
    badge: "AI",
    hue: "from-[oklch(0.746_0.173_240.5)]/35 to-transparent",
    image: GENAIImage,
    link: AICourseImage,
  },
  {
    title: "Data Analytics Course",
    issuer: "Infosmite EduTech LLP",
    date: "April 04, 2025",
    description: "Certificate of completion for the Data Analytics course covering statistical thinking and data-driven decision making.",
    badge: "DATA",
    hue: "from-[oklch(0.792_0.173_81.2)]/35 to-transparent",
    image: DataAnalyticsImage,
    link: DataAnalyticsImage,
  },
  {
    title: "Data Analytics Value Adder Course",
    issuer: "Infosmite EduTech LLP",
    date: "2025",
    description: "Recognition for completing the value added Data Analytics program with practical analytics training.",
    badge: "DATA",
    hue: "from-[oklch(0.7_0.173_190.5)]/35 to-transparent",
    image: DataAnalyticsValueAdderImage,
    link: DataAnalyticsValueAdderImage,
  },
  {
    title: "Machine Learning Course",
    issuer: "Vetri Technology Solutions",
    date: "April 12, 2026",
    description: "Certificate of completion for the Machine Learning course with hands-on modeling and evaluation practice.",
    badge: "ML",
    hue: "from-[oklch(0.61_0.236_273.3)]/35 to-transparent",
    image: MachineLearningImage,
    link: MachineLearningImage,
  },
  {
    title: "AI Course",
    issuer: "Vetri Technology Solutions",
    date: "2026",
    description: "Certificate for completing an applied AI course in intelligent system development.",
    badge: "AI",
    hue: "from-[oklch(0.82_0.173_340.5)]/35 to-transparent",
    image: AICourseImage,
    link: AICourseImage,
  },
  {
    title: "TechBlitz Symposium",
    issuer: "Anna University Regional Campus",
    date: "2025",
    description: "Participation certificate for the national technical symposium TechBlitz 2025.",
    badge: "EVENT",
    hue: "from-[oklch(0.682_0.162_28.4)]/35 to-transparent",
    image: SymposiumImage,
    link: SymposiumImage,
  },
];

function CertificateCard({ certificate, i }: { certificate: Certificate; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sry = useSpring(ry, { stiffness: 160, damping: 18 });
  const rotateX = useTransform(srx, (v) => `${v}deg`);
  const rotateY = useTransform(sry, (v) => `${v}deg`);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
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
        whileHover={{ y: -6, scale: 1.01, rotateX: 2, rotateY: -3 }}
        className="glass group relative overflow-hidden rounded-[1.6rem] border border-border/70 shadow-[0_20px_80px_rgba(0,0,0,0.16)]"
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${certificate.hue}`} />
        <div
          aria-hidden
          className="absolute inset-0 opacity-70 motion-safe:animate-[drift_16s_ease-in-out_infinite]"
          style={{ background: "var(--gradient-aurora)", filter: "blur(50px)" }}
        />
        <div className="relative flex h-full flex-col gap-5 p-6">
          <div className="relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-black/20">
            <img
              src={certificate.image}
              alt={`${certificate.title} certificate`}
              className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>

          <div className="flex items-center justify-between">
            <span className="rounded-full border border-white/20 bg-black/20 px-3 py-1 text-[10px] tracking-[0.3em] text-white/80 uppercase backdrop-blur">
              {certificate.badge}
            </span>
            <BadgeCheck className="h-5 w-5 text-white/80" />
          </div>

          <div className="rounded-[1.2rem] border border-white/10 bg-black/20 p-4 backdrop-blur-md">
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Sparkles className="h-4 w-4" />
              <span>{certificate.date}</span>
            </div>
            <h3 className="mt-3 text-2xl font-light text-white">{certificate.title}</h3>
            <p className="mt-2 text-sm text-white/70">{certificate.issuer}</p>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">{certificate.description}</p>

          {certificate.link && (
            <a
              href={certificate.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-border/70 bg-background/70 px-4 py-2 text-sm transition-colors hover:border-secondary hover:text-secondary"
            >
              View credential
            </a>
          )}
        </div>
      </motion.article>
    </motion.div>
  );
}

export function Galary() {
  return (
    <section id="certificates" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-40 lg:px-10">
      <SectionHeading
        index="04"
        eyebrow="Certificates"
        title={
          <>
            Milestones and
            <br />
            <span className="text-aurora">proof of growth.</span>
          </>
        }
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {CERTIFICATES.map((certificate, i) => (
          <CertificateCard key={certificate.title} certificate={certificate} i={i} />
        ))}
      </div>
    </section>
  );
}
