import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { CLINIC_INFO } from "../data/clinicData";
import { buildWhatsAppLink } from "../utils/whatsapp";

const NAV_LINKS = [
  { label: "Obras Sociales", href: "#obras-sociales" },
  { label: "Especialidades", href: "#especialidades" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Orthotips", href: "#orthotips" },
  { label: "Ubicación", href: "#ubicacion" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
        <a href="#" className="group flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-md shadow-sky-500/20 transition-transform duration-300 group-hover:scale-105">
            <span className="text-xl font-extrabold tracking-tight">C</span>
          </div>
          <div className="leading-tight">
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-sky-600">
              Centro Odontológico
            </span>
            <span className="block text-xl font-extrabold tracking-tight text-slate-900">
              {CLINIC_INFO.shortName}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[15px] font-medium text-slate-600 transition-colors hover:text-sky-600 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-sky-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-6 py-3 text-[15px] font-semibold text-white shadow-md shadow-sky-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-600 hover:shadow-lg hover:shadow-sky-500/30"
          >
            Agendar turno
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
          className="rounded-xl p-2.5 text-slate-700 hover:bg-slate-100 md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-6 py-3.5 text-base font-semibold text-white"
            >
              Agendar turno por WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}