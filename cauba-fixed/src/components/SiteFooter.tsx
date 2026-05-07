import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-bone border-t border-bone/10">
      <div className="px-6 md:px-10 pt-16 md:pt-28 pb-8 md:pb-10">
        <div className="grid md:grid-cols-12 gap-10 md:gap-12">
          <div className="md:col-span-7">
            <p className="text-[10px] tracking-[0.32em] uppercase opacity-50 mb-6 md:mb-8">
              ⌘ — Selected commissions, 2026 / 2028
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.04em] text-balance font-light">
              Begin a <span className="font-serif italic font-light text-gold">conversation</span><br />
              with the studio.
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-4 mt-8 md:mt-12 text-[10px] tracking-[0.32em] uppercase border-b border-bone/40 pb-1 hover:text-gold hover:border-gold transition-colors duration-500"
            >
              <span>Open a brief</span>
              <span>→</span>
            </Link>
          </div>
          <div className="md:col-span-5 grid grid-cols-2 gap-8 md:gap-10 md:pt-4 text-sm">
            <div className="space-y-2">
              <p className="text-[10px] tracking-[0.32em] uppercase opacity-50 mb-3">Studio · Bamako</p>
              <p className="opacity-80 leading-relaxed">Quartier du Fleuve<br />Avenue Modibo Keïta<br />Bamako, Mali</p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] tracking-[0.32em] uppercase opacity-50 mb-3">Studio · Dakar</p>
              <p className="opacity-80 leading-relaxed">12 Rue Léon Gontran Damas<br />Plateau, Dakar<br />Sénégal</p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] tracking-[0.32em] uppercase opacity-50 mb-3">Contact</p>
              <p className="opacity-80 leading-relaxed">studio@cauba.archi<br />+223 20 22 14 09</p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] tracking-[0.32em] uppercase opacity-50 mb-3">WhatsApp</p>
              <p className="opacity-80 leading-relaxed">+221 77 408 12 30<br />Mon – Thu / 09 – 18</p>
            </div>
          </div>
        </div>
        <div className="mt-16 md:mt-24 pt-6 border-t border-bone/10 flex flex-wrap items-end justify-between gap-4 text-[10px] tracking-[0.32em] uppercase opacity-55">
          <span>© MMXXVI — CAUBA Architecture</span>
          <span className="hidden sm:inline">Contemporary Sahelian Practice</span>
          <div className="flex gap-4 md:gap-6">
            <a className="hover:text-gold transition-colors" href="#">Instagram</a>
            <a className="hover:text-gold transition-colors" href="#">LinkedIn</a>
            <a className="hover:text-gold transition-colors" href="#">Journal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
