import { useState } from "react";
import { ArrowUpRight, CalendarCheck, ShieldCheck, Sparkles, Clock } from "lucide-react";
import { CLINIC_INFO, ESPECIALIDADES, OBRAS_SOCIALES } from "../data/clinicData";
import Reveal from "./Reveal";

const FRANJAS = ["Sin preferencia", "Por la mañana", "Por la tarde"];

export default function TurnoRapido() {
  const [especialidad, setEspecialidad] = useState("Odontología General");
  const [cobertura, setCobertura] = useState("APROSS");
  const [franja, setFranja] = useState("Sin preferencia");

  const mensajeArmado = `Hola ${CLINIC_INFO.name}! Quisiera pedir un turno para ${especialidad} (${cobertura})${
    franja !== "Sin preferencia" ? ` - preferencia: ${franja.toLowerCase()}` : ""
  }.`;

  const whatsappHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    mensajeArmado
  )}`;

  return (
    <section
      id="turno-rapido"
      className="w-full bg-gradient-to-br from-sky-600 via-sky-500 to-cyan-500 py-16 text-white sm:py-24"
    >
      <div className="w-full px-6 sm:px-10 xl:px-16">
        <Reveal variant="up">
          <div className="grid items-center gap-10 xl:grid-cols-12 xl:gap-14">
            {/* Columna izquierda: Valor del flujo ordenado */}
            <div className="xl:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold backdrop-blur-xs">
                <Sparkles className="h-4 w-4 text-amber-300" />
                Agenda ágil sin vueltas
              </span>

              <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-6xl xl:leading-[1.06]">
                Pedí tu turno en segundos
              </h2>

              <p className="mt-5 text-lg leading-relaxed text-sky-50 sm:text-xl">
                Seleccioná el tratamiento y tu cobertura para enviar el mensaje
                listo a recepción por WhatsApp, sin repetir datos de más.
              </p>

              <div className="mt-8 space-y-3 text-base text-sky-50">
                <p className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-amber-300" />
                  Obras sociales, prepagas y atención particular
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 shrink-0 text-amber-300" />
                  Coordinación directa con el centro en Córdoba
                </p>
              </div>
            </div>

            {/* Columna derecha: Selector interactivo */}
            <div className="xl:col-span-7">
              <div className="rounded-3xl border border-white/25 bg-white p-6 text-slate-900 shadow-2xl shadow-sky-950/20 sm:p-10">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="select-especialidad"
                      className="block text-sm font-bold uppercase tracking-wider text-slate-500"
                    >
                      1. Especialidad o motivo
                    </label>
                    <select
                      id="select-especialidad"
                      value={especialidad}
                      onChange={(e) => setEspecialidad(e.target.value)}
                      className="mt-2.5 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3.5 text-base font-semibold text-slate-900 transition focus:border-sky-500 focus:bg-white focus:outline-none"
                    >
                      <option value="Evaluación / Consulta general">
                        Evaluación / Consulta general
                      </option>
                      {ESPECIALIDADES.map((esp) => (
                        <option key={esp.id} value={esp.title}>
                          {esp.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="select-cobertura"
                      className="block text-sm font-bold uppercase tracking-wider text-slate-500"
                    >
                      2. Obra social o particular
                    </label>
                    <select
                      id="select-cobertura"
                      value={cobertura}
                      onChange={(e) => setCobertura(e.target.value)}
                      className="mt-2.5 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3.5 text-base font-semibold text-slate-900 transition focus:border-sky-500 focus:bg-white focus:outline-none"
                    >
                      <option value="Atención Particular">Atención Particular</option>
                      {OBRAS_SOCIALES.map((obra) => (
                        <option key={obra.name} value={obra.name}>
                          {obra.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-6">
                  <span className="block text-sm font-bold uppercase tracking-wider text-slate-500">
                    3. Preferencia horaria
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {FRANJAS.map((item) => {
                      const active = franja === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setFranja(item)}
                          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                            active
                              ? "bg-amber-400 text-slate-950 shadow-xs"
                              : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-sky-300 hover:text-sky-700"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Vista previa del mensaje que sale por WhatsApp */}
                <div className="mt-7 rounded-2xl border border-slate-200/80 bg-slate-50 p-4 sm:p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Mensaje listo para enviar
                  </p>
                  <p className="mt-1.5 text-base font-medium text-slate-700">
                    “{mensajeArmado}”
                  </p>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-sky-500 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-sky-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-600"
                >
                  <CalendarCheck className="h-5 w-5" />
                  Enviar consulta por WhatsApp
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}