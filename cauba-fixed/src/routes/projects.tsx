import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { projects } from "@/data/projects";
import { PageTransition } from "@/components/PageTransition";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Works — CAUBA Architecture" },
      { name: "description", content: "Selected projects: institutional, defense, healthcare, urbanism, residential and cultural commissions across the Sahel." },
      { property: "og:title", content: "Works — CAUBA Architecture" },
      { property: "og:description", content: "Selected projects across the Sahel." },
    ],
  }),
  component: Projects,
});

function Projects() {
  const [active, setActive] = useState(0);
  const project = projects[active];

  return (
    <PageTransition>
      <section className="min-h-[100svh] bg-ink text-bone pt-28 sm:pt-32 pb-16 px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-6 md:gap-10 mb-12 md:mb-20">
          <p className="md:col-span-3 text-[10px] tracking-[0.32em] uppercase opacity-50">
            Index — MMXXIV / MMXXVII
          </p>
          <h1 className="md:col-span-9 font-display text-4xl sm:text-5xl md:text-8xl tracking-[-0.05em] font-light text-balance">
            Works <span className="font-serif italic font-light text-gold">in the Sahel.</span>
          </h1>
        </div>

        {/* Mobile: image on top, list below */}
        <div className="grid md:grid-cols-12 gap-6 md:gap-10">
          <div className="md:col-span-7 relative aspect-[4/3] md:aspect-[16/10] overflow-hidden bg-earth/30">
            <motion.img
              key={project.slug}
              src={project.cover}
              alt={`${project.title} — ${project.location}`}
              loading="lazy"
              width={1600}
              height={1100}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.7, 0, 0.2, 1] }}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 flex justify-between text-[10px] tracking-[0.32em] uppercase opacity-80 bg-gradient-to-t from-ink/70 to-transparent pt-20">
              <span>{project.category}</span>
              <span>{project.status}</span>
            </div>
          </div>

          <div className="md:col-span-5">
            <ul className="divide-y divide-bone/10 border-y border-bone/10">
              {projects.map((p, i) => (
                <li key={p.slug}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`w-full text-left py-4 sm:py-5 grid grid-cols-12 gap-2 sm:gap-3 items-baseline transition-opacity duration-500 ${
                      i === active ? "opacity-100" : "opacity-40 hover:opacity-80"
                    }`}
                  >
                    <span className="col-span-1 text-[10px] tracking-[0.32em] tabular-nums opacity-60">
                      {p.index}
                    </span>
                    <span className="col-span-8 font-display text-xl sm:text-2xl md:text-3xl tracking-[-0.03em] font-light">
                      {p.title}
                    </span>
                    <span className="col-span-3 text-right text-[10px] tracking-[0.32em] uppercase tabular-nums opacity-60">
                      {p.year}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <motion.div
              key={project.slug + "-meta"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-8 md:mt-12 space-y-6 md:space-y-8"
            >
              <p className="text-base md:text-lg leading-relaxed text-balance opacity-90">{project.blurb}</p>
              <dl className="grid grid-cols-2 gap-y-4 sm:gap-y-5 gap-x-6 text-sm border-t border-bone/10 pt-5 sm:pt-6">
                <Meta label="Location" value={project.location} />
                <Meta label="Year" value={project.year} />
                <Meta label="Programme" value={project.category} />
                <Meta label="Status" value={project.status} />
              </dl>
            </motion.div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] tracking-[0.32em] uppercase opacity-50 mb-1.5">{label}</dt>
      <dd className="font-display tracking-tight">{value}</dd>
    </div>
  );
}
