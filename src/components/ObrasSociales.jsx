import { ShieldCheck, ArrowUpRight } from "lucide-react";
import { OBRAS_SOCIALES } from "../data/clinicData";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function ObrasSociales() {
  return (
    <section id="obras-sociales" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
            Coberturas y Obras Sociales
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Atendemos tu obra social o prepaga
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Trabajamos con APROSS y diversas coberturas médicas con cobertura
            del 100% sin cobro adicional según plan. Elegí tu cobertura para
            consultar disponibilidad de turnos.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OBRAS_SOCIALES.map((obra) => (
            <a
              key={obra.name}
              href={buildWhatsAppLink({ obraSocial: obra.name })}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 transition hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50/50 hover:shadow-md hover:shadow-sky-500/5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sky-600 shadow-xs ring-1 ring-slate-200/80">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-600" />
              </div>

              <div className="mt-5">
                <h3 className="text-base font-bold text-slate-900">
                  {obra.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {obra.note}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}