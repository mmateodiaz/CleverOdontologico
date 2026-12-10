import { ArrowUpRight, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { CLINIC_INFO } from "../data/clinicData";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-gradient-to-br from-sky-50/90 via-white to-amber-50/40 py-14 lg:py-20">
      {/* Halos decorativos suaves de fondo */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-sky-200/30 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-amber-200/25 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Columna izquierda: Tipografía protagonista */}
        <div className="lg:col-span-7">
          <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-white/90 px-4 py-2 text-sm font-semibold text-sky-800 shadow-xs">
            <Sparkles className="h-4 w-4 text-amber-500" />
            Odontología integral para niños y adultos en Córdoba
          </div>

          <h1 className="animate-fade-up-delay-1 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Tu sonrisa en manos de{" "}
            <span className="bg-gradient-to-r from-sky-600 to-cyan-500 bg-clip-text text-transparent">
              profesionales
            </span>{" "}
            de confianza.
          </h1>

          <p className="animate-fade-up-delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl">
            En <strong>{CLINIC_INFO.name}</strong> priorizamos el vínculo humano
            y los tratamientos personalizados: odontología general, ortodoncia,
            estética dental, implantes y armonización orofacial.
          </p>

          <div className="animate-fade-up-delay-2 mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-sky-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-sky-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-600 hover:shadow-xl hover:shadow-sky-500/30"
            >
              Iniciar consulta por WhatsApp
              <ArrowUpRight className="h-5 w-5" />
            </a>

            <a
              href="#especialidades"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/90 px-8 py-4 text-base font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-700"
            >
              Explorar tratamientos
            </a>
          </div>

          <div className="animate-fade-up-delay-2 mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-base text-slate-600">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-5 w-5 text-sky-500" />
              Zapican 3090, Córdoba
            </span>
            <span className="inline-flex items-center gap-2">
              <Phone className="h-5 w-5 text-sky-500" />
              {CLINIC_INFO.phoneDisplay}
            </span>
          </div>
        </div>

        {/* Columna derecha: Arco orgánico editorial (sin caja cuadrada) */}
        <div className="animate-fade-up-delay-1 relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative mx-auto flex aspect-[4/4.6] w-full max-w-[430px] flex-col justify-between overflow-hidden rounded-t-full rounded-b-[2.5rem] border border-sky-100 bg-gradient-to-b from-sky-100/80 via-sky-50/70 to-amber-50/80 p-8 pt-16 shadow-xl shadow-sky-900/5 sm:p-10 sm:pt-20">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-sky-600 shadow-sm">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
                Coberturas Activas
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Atendemos APROSS y Prepagas
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                SanCor Salud · Omint · Medifé · Medicus · Protección Médica · Consulmed · SRSalud
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-2xl bg-white/90 px-5 py-3.5 shadow-xs backdrop-blur-xs">
                <span className="text-base font-bold text-slate-800">APROSS</span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                  Turnos activos
                </span>
              </div>

              <a
                href={buildWhatsAppLink({ servicio: "consultar cobertura de mi obra social" })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 py-4 text-base font-semibold text-white transition hover:bg-slate-800"
              >
                Consultar mi cobertura
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Tarjeta flotante superpuesta (estilo badge editorial) */}
          <div className="animate-float-slow absolute -bottom-5 -left-2 rounded-2xl border border-slate-200/80 bg-white px-5 py-3.5 shadow-lg sm:-left-6">
            <p className="text-sm font-semibold text-slate-800">
              “Cobertura 100% según plan, sin cobro adicional”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}