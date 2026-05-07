import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { HERO, projects, philosophy, services } from "@/data/projects";
import { PageTransition } from "@/components/PageTransition";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CAUBA — Contemporary Sahelian Architecture" },
      { name: "description", content: "CAUBA is a contemporary architectural practice based in the Sahel, designing institutional, civic and cultural buildings of monumental presence." },
      { property: "og:title", content: "CAUBA — Contemporary Sahelian Architecture" },
      { property: "og:description", content: "Institutional, defense, healthcare and cultural architecture across West Africa." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageTransition>
      <Hero />
      <Featured />
      <Philosophy />
      <Services />
      <Marquee />
    </PageTransition>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-ink grain">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={HERO}
          alt="Monumental Sahelian institutional architecture in raw concrete at golden hour"
          width={1920}
          height={1080}
          className="h-full w-full object-cover ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/10 to-ink/85" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 h-full flex flex-col justify-between px-6 md:px-10 pt-28 sm:pt-32 pb-10 sm:pb-12 text-bone">
        <div className="flex justify-between text-[10px] tracking-[0.32em] uppercase opacity-70">
          <span>Est. MMXIV</span>
          <span className="hidden sm:inline">N 12°38′ — W 8°00′</span>
        </div>

        <div className="flex flex-col items-center text-center">
          <p className="text-[10px] tracking-[0.4em] uppercase opacity-60 mb-6 sm:mb-10 fade-up">
            Contemporary Sahelian Architecture
          </p>
          <h1 className="font-display text-[22vw] sm:text-[18vw] md:text-[14vw] leading-[0.85] tracking-[-0.06em] font-light">
            <span className="block reveal-mask">CAUBA</span>
          </h1>
          <p className="mt-6 sm:mt-10 max-w-sm sm:max-w-md text-sm md:text-base leading-relaxed opacity-80 fade-up text-balance px-2" style={{ animationDelay: "0.6s" }}>
            An architectural practice between Bamako and Dakar — designing institutional,
            civic and cultural buildings of monumental presence.
          </p>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-6 text-[10px] tracking-[0.32em] uppercase opacity-70">
          <span>Bamako · Dakar · Niamey</span>
          <Link
            to="/projects"
            className="group inline-flex items-center gap-4 border-b border-bone/40 pb-1 hover:text-gold hover:border-gold transition-colors duration-500"
          >
            <span>Selected works</span>
            <span className="transition-transform group-hover:translate-y-1">↓</span>
          </Link>
          <span className="hidden md:inline">Scroll</span>
        </div>
      </motion.div>
    </section>
  );
}

function Featured() {
  return (
    <section className="bg-ink text-bone px-6 md:px-10 py-20 md:py-48">
      <div className="grid md:grid-cols-12 gap-6 md:gap-10 mb-16 md:mb-24">
        <p className="md:col-span-3 text-[10px] tracking-[0.32em] uppercase opacity-50">
          ⌗ 01 — Selected works
        </p>
        <h2 className="md:col-span-9 font-display text-3xl md:text-7xl tracking-[-0.04em] font-light text-balance">
          Six commissions across the <span className="font-serif italic font-light text-gold">Sahel</span>, drawn from a practice of mass, light and silence.
        </h2>
      </div>

      <div className="space-y-20 md:space-y-44">
        {projects.map((p, i) => (
          <FeaturedProject key={p.slug} project={p} index={i} />
        ))}
      </div>

      <div className="mt-16 md:mt-32 flex justify-end">
        <Link to="/projects" className="text-[10px] tracking-[0.32em] uppercase border-b border-bone/40 pb-1 hover:text-gold hover:border-gold transition-colors duration-500">
          Index of works →
        </Link>
      </div>
    </section>
  );
}

function FeaturedProject({ project, index }: { project: typeof projects[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const isLeft = index % 2 === 0;

  return (
    <article ref={ref} className="grid grid-cols-12 gap-6 md:gap-10 items-end">
      {/* Image — always full width on mobile, partial on desktop */}
      <div className={`col-span-12 ${isLeft ? "md:col-span-8 md:col-start-1" : "md:col-span-8 md:col-start-5"} relative aspect-[4/3] md:aspect-[16/10] overflow-hidden`}>
        <motion.img
          src={project.cover}
          alt={`${project.title} — ${project.location}`}
          loading="lazy"
          width={1600}
          height={1100}
          style={{ y }}
          className="absolute inset-0 w-full h-[115%] object-cover"
        />
      </div>
      {/* Text — below image on mobile, side on desktop */}
      <div className={`col-span-12 ${isLeft ? "md:col-span-4 md:row-start-1" : "md:col-span-4 md:col-start-1 md:row-start-1"} flex flex-col gap-4 md:gap-5 md:pb-6`}>
        <div className="flex items-center gap-4 text-[10px] tracking-[0.32em] uppercase opacity-50">
          <span className="tabular-nums">{project.index}</span>
          <span className="hairline flex-1" />
          <span>{project.year}</span>
        </div>
        <h3 className="font-display text-2xl md:text-4xl tracking-[-0.03em] font-light text-balance">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed opacity-75 text-pretty">{project.blurb}</p>
        <div className="flex items-center justify-between text-[10px] tracking-[0.32em] uppercase opacity-60 mt-2">
          <span>{project.category}</span>
          <span>{project.location}</span>
        </div>
      </div>
    </article>
  );
}

function Philosophy() {
  return (
    <section className="bg-bone text-ink px-6 md:px-10 py-20 md:py-48 grain">
      <div className="grid md:grid-cols-12 gap-6 md:gap-10 mb-16 md:mb-24">
        <p className="md:col-span-3 text-[10px] tracking-[0.32em] uppercase opacity-50">
          ⌗ 02 — Philosophy
        </p>
        <div className="md:col-span-9">
          <h2 className="font-display text-3xl md:text-7xl leading-[1.0] tracking-[-0.04em] font-light text-balance">
            We do not place buildings <span className="font-serif italic font-light">upon</span> the land. We let the land <span className="font-serif italic font-light">become</span> the building — slow, oriented to the wind, to the sun, to the long silence of the Sahel.
          </h2>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-6 md:gap-10">
        <div className="md:col-span-3 hidden md:block" />
        <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-10 md:gap-y-14">
          {philosophy.map((p) => (
            <div key={p.k} className="border-t border-ink/15 pt-5">
              <div className="flex items-baseline gap-3 mb-3">
                <span className="text-[10px] tracking-[0.32em] uppercase opacity-50 tabular-nums">{p.n}</span>
                <h3 className="font-display text-xl tracking-[-0.02em]">{p.k}</h3>
              </div>
              <p className="text-sm leading-relaxed opacity-75 text-pretty">{p.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="bg-ink text-bone px-6 md:px-10 py-20 md:py-48">
      <div className="grid md:grid-cols-12 gap-6 md:gap-10 mb-16 md:mb-20">
        <p className="md:col-span-3 text-[10px] tracking-[0.32em] uppercase opacity-50">
          ⌗ 03 — Services
        </p>
        <h2 className="md:col-span-9 font-display text-3xl md:text-7xl tracking-[-0.04em] font-light text-balance">
          A full <span className="font-serif italic font-light text-gold">atelier</span> — from first sketch to construction supervision.
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border-t border-bone/10">
        {services.map((s) => (
          <div key={s.name} className="group p-6 md:p-10 border-b border-bone/10 sm:border-r sm:[&:nth-child(2n)]:border-r-0 md:[&:nth-child(2n)]:border-r md:[&:nth-child(3n)]:border-r-0 hover:bg-earth/30 transition-colors duration-700">
            <div className="flex items-baseline gap-4 mb-6 md:mb-8">
              <span className="text-[10px] tracking-[0.32em] uppercase opacity-50 tabular-nums">{s.code}</span>
              <span className="hairline flex-1" />
            </div>
            <h3 className="font-display text-2xl md:text-4xl tracking-[-0.03em] font-light mb-4 md:mb-6">{s.name}</h3>
            <p className="text-sm leading-relaxed opacity-70 text-pretty">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Concrete", "Sand", "Lime", "Laterite", "Light", "Silence", "Stone", "Palm", "Earth"];
  return (
    <section className="bg-ink text-bone py-12 md:py-16 overflow-hidden border-y border-bone/10">
      <div className="flex gap-12 md:gap-16 marquee whitespace-nowrap">
        {[...words, ...words, ...words].map((w, i) => (
          <span key={i} className="font-display text-4xl md:text-7xl tracking-[-0.04em] font-light opacity-90">
            {w} <span className="text-gold font-serif italic">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}
