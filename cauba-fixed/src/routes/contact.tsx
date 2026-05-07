import { createFileRoute } from "@tanstack/react-router";
import { PageTransition } from "@/components/PageTransition";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — CAUBA Architecture" },
      { name: "description", content: "Inquiries for new commissions, press and collaborations. Studios in Bamako and Dakar." },
      { property: "og:title", content: "Contact — CAUBA Architecture" },
      { property: "og:description", content: "Inquiries for commissions, press and collaborations." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <PageTransition>
      <section className="min-h-[100svh] bg-ink text-bone pt-28 sm:pt-32 pb-16 sm:pb-24 px-6 md:px-10 flex flex-col justify-between gap-16 md:gap-0">
        <div className="grid md:grid-cols-12 gap-6 md:gap-10">
          <p className="md:col-span-3 text-[10px] tracking-[0.32em] uppercase opacity-50">
            ⌗ Contact
          </p>
          <div className="md:col-span-9">
            <h1 className="font-display text-4xl sm:text-5xl md:text-[9vw] leading-[0.9] tracking-[-0.05em] font-light text-balance">
              Write to <span className="font-serif italic font-light text-gold">the studio.</span>
            </h1>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6 md:gap-10 md:mt-32">
          <div className="md:col-span-3 text-[10px] tracking-[0.32em] uppercase opacity-50">
            ⌗ Channels
          </div>
          <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
            <Block title="Commissions" lines={["new@cauba.archi", "+223 20 22 14 09", "Mon — Thu / 09:00 – 18:00"]} />
            <Block title="WhatsApp" lines={["+221 77 408 12 30", "Direct line, partners only", "Reply within 24h"]} />
            <Block title="Press &amp; Editorial" lines={["press@cauba.archi", "Hi-res images on request", "Embargoed previews available"]} />
            <Block title="Studios" lines={["Bamako, Mali", "Dakar, Sénégal", "Site office · Niamey, Niger"]} />
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6 md:gap-10 md:mt-32 border-t border-bone/15 pt-12 md:pt-16">
          <p className="md:col-span-3 text-[10px] tracking-[0.32em] uppercase opacity-50">
            ⌗ Inquiry
          </p>
          <div className="md:col-span-9 space-y-8 md:space-y-10">
            <Field label="Name &amp; institution" />
            <Field label="Email" />
            <Field label="Site &amp; programme" />
            <Field label="A few words" textarea />
            <button
              type="button"
              className="text-[10px] tracking-[0.32em] uppercase border-b border-bone pb-1 hover:text-gold hover:border-gold transition-colors duration-500"
            >
              Send inquiry →
            </button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

function Block({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div>
      <h3
        className="font-display text-2xl md:text-3xl tracking-[-0.03em] font-light mb-3 md:mb-4"
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {lines.map((l) => (
        <p key={l} className="text-sm opacity-75 leading-relaxed">{l}</p>
      ))}
    </div>
  );
}

function Field({ label, textarea }: { label: string; textarea?: boolean }) {
  return (
    <label className="block border-b border-bone/30 pb-2 focus-within:border-gold transition-colors duration-500">
      <span
        className="block text-[10px] tracking-[0.32em] uppercase opacity-50 mb-2"
        dangerouslySetInnerHTML={{ __html: label }}
      />
      {textarea ? (
        <textarea
          rows={3}
          className="w-full bg-transparent outline-none font-display text-xl sm:text-2xl md:text-3xl tracking-[-0.03em] font-light resize-none"
        />
      ) : (
        <input className="w-full bg-transparent outline-none font-display text-xl sm:text-2xl md:text-3xl tracking-[-0.03em] font-light" />
      )}
    </label>
  );
}
