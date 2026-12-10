import { CheckCircle2, ExternalLink } from "lucide-react";
import { CLINIC_INFO } from "../data/clinicData";
import { buildWhatsAppLink } from "../utils/whatsapp";

const PILLARS = [
  "Priorizamos el vínculo cercano y transparente entre profesional y paciente.",
  "Planes de tratamiento personalizados según necesidad clínica y estética.",
  "Atención cuidada para niños, adultos y pacientes especiales.",
];

export default function Nosotros() {
  return (
    <section id="nosotros" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-sky-100 via-slate-50 to-amber-100/70 p-8 sm:p-10">
            <div className="rounded-2xl border border-white/80 bg-white/90 p-6 shadow-sm backdrop-blur-xs">
              <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                Nuestro Enfoque
              </span>
              <blockquote className="mt-4 text-lg font-semibold leading-snug text-slate-800 sm:text-xl">
                “Somos un grupo de profesionales capacitados para cubrir todas
                las necesidades del paciente a nivel bucal, brindando calidad en
                los tratamientos y en el servicio.”
              </blockquote>
              <p className="mt-4 text-sm text-slate-500">
                Podés reemplazar este bloque visual por una foto del consultorio
                o del equipo en <code>src/assets/</code>.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
            Quiénes Somos
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Cuidado profesional pensado para vos
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            En <strong>{CLINIC_INFO.name}</strong> acompañamos cada consulta
            con escucha activa, diagnóstico claro y seguimiento continuo para que
            te sientas cómodo en cada visita.
          </p>

          <ul className="mt-6 space-y-3.5">
            {PILLARS.map((pillar) => (
              <li key={pillar} className="flex items-start gap-3 text-sm text-slate-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-500" />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppLink({ servicio: "una evaluación inicial" })}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600"
            >
              Pedir evaluación
            </a>
            <a
              href={CLINIC_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
            >
              <ExternalLink className="h-4 w-4" />
              {CLINIC_INFO.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}