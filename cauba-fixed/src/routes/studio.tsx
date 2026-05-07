import { createFileRoute } from "@tanstack/react-router";
import { PageTransition } from "@/components/PageTransition";
import { STUDIO_IMG } from "@/data/projects";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "Studio — CAUBA Architecture" },
      { name: "description", content: "An atelier between Bamako and Dakar, shaping a contemporary Sahelian architecture in concrete, earth and light." },
      { property: "og:title", content: "Studio — CAUBA Architecture" },
      { property: "og:description", content: "An atelier between Bamako and Dakar." },
    ],
  }),
  component: Studio,
});

function Studio() {
  return (
    <PageTransition>
      <section className="pt-28 sm:pt-32 pb-16 md:pb-20 px-6 md:px-10 bg-ink text-bone">
        <div className="grid md:grid-cols-12 gap-6 md:gap-10">
          <p className="md:col-span-3 text-[10px] tracking-[0.32em] uppercase opacity-50">
            ⌗ Atelier
          </p>
          <div className="md:col-span-9">
            <h1 className="font-display text-4xl sm:text-5xl md:text-8xl leading-[0.95] tracking-[-0.05em] font-light text-balance">
              An atelier <span className="font-serif italic font-light text-gold">between</span> Bamako and Dakar.
            </h1>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 pb-16 md:pb-32 bg-ink">
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={STUDIO_IMG}
            alt="The CAUBA studio interior — concrete table with architectural models and pinned drawings"
            loading="lazy"
            width={1920}
            height={1080}
            className="w-full h-full object-cover ken-burns"
          />
        </div>
      </section>

      <section className="px-6 md:px-10 pb-24 md:pb-40 bg-ink text-bone">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-3 text-[10px] tracking-[0.32em] uppercase opacity-50">
            Practice
          </div>
          <div className="md:col-span-6 space-y-5 md:space-y-6 text-base md:text-lg leading-relaxed text-pretty opacity-90">
            <p>
              CAUBA was founded in 2014 to compose a contemporary architecture
              of the Sahel — institutional in its calm, monumental in its mass,
              and unmistakably African in its hand.
            </p>
            <p>
              We work for ministries, foundations, hospitals and discreet private
              clients across Mali, Sénégal, Mauritanie, Niger and Burkina Faso.
              Each commission begins with a season spent on site — measuring the
              wind, the prayer, the angle of the late sun on a courtyard wall.
            </p>
            <p>
              The atelier counts twenty-two architects, engineers and craftsmen.
              We accept four to six commissions a year.
            </p>
          </div>
          <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-1 gap-6 md:space-y-10">
            <Stat k="Built since 2014" v="41" />
            <Stat k="Commissions / year" v="4—6" />
            <Stat k="Awards & honours" v="14" />
            <Stat k="Countries" v="07" />
          </div>
        </div>
      </section>

      <section className="bg-bone text-ink px-6 md:px-10 py-20 md:py-32 grain">
        <p className="text-[10px] tracking-[0.32em] uppercase opacity-50 mb-8 md:mb-12">Recognition</p>
        <ul className="divide-y divide-ink/15 border-y border-ink/15">
          {[
            ["MMXXVI", "Aga Khan Award for Architecture — Shortlist", "Bibliothèque Nationale, Niamey"],
            ["MMXXV", "Dezeen Awards — Civic Building of the Year", "Académie Militaire du Sahel"],
            ["MMXXIV", "Architectural Review — Emerging Practice", "CAUBA"],
            ["MMXXIII", "Wallpaper* Design Awards", "Hôpital Régional de Mopti"],
            ["MMXXII", "RIBA International Award — Nominee", "Résidence du Fleuve"],
          ].map(([y, name, project]) => (
            <li key={name} className="py-5 md:py-7 grid grid-cols-12 gap-2 md:gap-4 items-baseline">
              <span className="col-span-2 tabular-nums opacity-60 text-[11px] tracking-[0.2em]">{y}</span>
              <span className="col-span-10 md:col-span-7 font-display text-lg sm:text-xl md:text-2xl tracking-[-0.02em] font-light">{name}</span>
              <span className="col-span-10 col-start-3 md:col-span-3 md:col-start-auto md:text-right text-sm opacity-60">{project}</span>
            </li>
          ))}
        </ul>
      </section>
    </PageTransition>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-t border-bone/15 pt-4">
      <p className="font-display text-4xl md:text-6xl tracking-[-0.04em] font-light">{v}</p>
      <p className="text-[10px] tracking-[0.32em] uppercase opacity-50 mt-2 md:mt-3">{k}</p>
    </div>
  );
}
