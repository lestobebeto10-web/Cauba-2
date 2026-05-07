import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const nav = [
  { to: "/", label: "Index" },
  { to: "/projects", label: "Works" },
  { to: "/studio", label: "Studio" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [time, setTime] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Africa/Bamako",
        }).format(new Date())
      );
    t();
    const i = setInterval(t, 30000);
    return () => clearInterval(i);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference text-bone">
        <div className="flex items-center justify-between px-6 md:px-10 py-6">
          <Link
            to="/"
            className="font-display text-[13px] tracking-[0.32em] uppercase font-medium"
            onClick={() => setOpen(false)}
          >
            CAUBA<span className="text-gold">.</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10 text-[10px] tracking-[0.32em] uppercase">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "opacity-100" }}
                className="opacity-55 hover:opacity-100 transition-opacity duration-500"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block text-[10px] tracking-[0.32em] uppercase tabular-nums opacity-70">
            Bamako · {time}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center gap-[5px] w-8 h-8 z-50"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span
              className={`block h-px w-6 bg-bone transition-all duration-300 ${open ? "rotate-45 translate-y-[6px]" : ""}`}
            />
            <span
              className={`block h-px w-6 bg-bone transition-all duration-300 ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-px w-6 bg-bone transition-all duration-300 ${open ? "-rotate-45 -translate-y-[6px]" : ""}`}
            />
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-ink flex flex-col justify-between px-6 py-24 transition-all duration-500 md:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col gap-2">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: true }}
              activeProps={{ className: "opacity-100 text-gold" }}
              className="font-display text-5xl tracking-[-0.04em] font-light text-bone opacity-60 hover:opacity-100 transition-opacity duration-300 py-3 border-b border-bone/10"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="text-[10px] tracking-[0.32em] uppercase text-bone opacity-50">
          Bamako · {time}
        </div>
      </div>
    </>
  );
}
