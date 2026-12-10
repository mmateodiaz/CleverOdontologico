import { useState } from "react";
import {
  ShieldCheck,
  Smile,
  Sparkles,
  Layers,
  HeartHandshake,
  Users,
  Activity,
  Wand2,
  MessageCircle,
} from "lucide-react";
import { ESPECIALIDADES } from "../data/clinicData";
import { buildWhatsAppLink } from "../utils/whatsapp";

const ICONS = {
  ShieldCheck,
  Smile,
  Sparkles,
  Layers,
  HeartHandshake,
  Users,
  Activity,
  Wand2,
};

const CATEGORIES = [
  "Todas",
  "General y Niños",
  "Ortodoncia",
  "Estética",
  "Especialidades",
];

export default function Especialidades() {
  const [selectedCategory, setSelectedCategory] = useState("Todas");

  const filtered =
    selectedCategory === "Todas"
      ? ESPECIALIDADES
      : ESPECIALIDADES.filter((item) => item.category === selectedCategory);

  return (
    <section id="especialidades" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Tratamientos y Especialidades
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Soluciones integrales para cada etapa
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Cada paciente recibe un diagnóstico a medida con enfoque preventivo,
              funcional y estético.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-sky-600 text-white shadow-sm shadow-sky-600/20"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-sky-700"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => {
            const IconComponent = ICONS[item.icon] || ShieldCheck;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:border-sky-200 hover:shadow-md"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <span className="mt-4 inline-block text-[11px] font-semibold uppercase tracking-wider text-amber-600">
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

                <a
                  href={buildWhatsAppLink({ servicio: item.title })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition hover:text-sky-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Consultar tratamiento
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}