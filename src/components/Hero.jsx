import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { CLINIC_INFO } from "../data/clinicData";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function Hero() {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffsetY(Math.min(window.scrollY * 0.14, 70));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative flex min-h-[calc(100vh-84px)] w-full items-center overflow-hidden bg-gradient-to-br from-sky-50/90 via-white to-amber-50/50 py-14 lg:py-20">
      <div className="pointer-events-none absolute -top-24 -left-24 h-[28rem] w-[28rem] rounded-full bg-sky-200/35 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[28rem] w-[28rem] rounded-full bg-amber-200/30 blur-3xl" />

      <div className="relative grid w-full items-center gap-12 px-6 sm:px-10 xl:grid-cols-12 xl:gap-16 xl:px-16">
        <div className="xl:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-sky-200/80 bg-white/95 px-4 py-2 text-sm font-semibold text-sky-800 shadow-xs sm:text-base">
            <Sparkles className="h-4 w-4 text-amber-500" />
            Odontología integral para niños y adultos en Córdoba
          </div>

          <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl xl:text-7xl xl:leading-[1.05]">
            Tu sonrisa en manos de{" "}
            <span className="bg-gradient-to-r from-sky-600 to-cyan-500 bg-clip-text text-transparent">
              profesionales
            </span>{" "}
            de confianza.
          </h1>

          <p className="mt-7 max-w-3xl text-xl leading-relaxed text-slate-600 sm:text-2xl">
            En <strong>{CLINIC_INFO.name}</strong> priorizamos el vínculo humano
            y los tratamientos personalizados: odontología general, ortodoncia,
            estética dental, implantes y armonización orofacial.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-sky-500 px-9 py-4 text-lg font-semibold text-white shadow-lg shadow-sky-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-600"
            >
              Iniciar consulta por WhatsApp
              <ArrowUpRight className="h-5 w-5" />
            </a>

            <a
              href="#especialidades"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/95 px-9 py-4 text-lg font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-700"
            >
              Explorar tratamientos
            </a>
          </div>

          <div className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-3 text-lg text-slate-600">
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

        <div
          style={{ transform: `translateY(${offsetY}px)` }}
          className="relative mx-auto w-full max-w-lg transition-transform duration-150 ease-out xl:col-span-5 xl:max-w-none"
        >
          <div className="relative mx-auto flex min-h-[480px] w-full max-w-[500px] flex-col justify-between overflow-hidden rounded-t-full rounded-b-[2.5rem] border border-sky-100 bg-gradient-to-b from-sky-100/85 via-sky-50/75 to-amber-50/85 p-8 pt-16 shadow-xl shadow-sky-900/5 sm:p-10 sm:pt-20">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-sky-600 shadow-sm">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700 sm:text-sm">
                Coberturas Activas
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Atendemos APROSS y Prepagas
              </h2>
              <p className="mt-3 text-base text-slate-600 sm:text-lg">
                SanCor Salud · Omint · Medifé · Medicus · Protección Médica · Consulmed · SRSalud
              </p>
            </div>

            <div className="mt-7 space-y-3.5">
              <div className="flex items-center justify-between rounded-2xl bg-white/95 px-5 py-4 shadow-xs">
                <span className="text-lg font-bold text-slate-800">APROSS</span>
                <span className="rounded-full bg-emerald-100 px-3.5 py-1 text-sm font-bold text-emerald-700">
                  Turnos activos
                </span>
              </div>

              <a
                href={buildWhatsAppLink({ servicio: "consultar cobertura de mi obra social" })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 py-4 text-lg font-semibold text-white transition hover:bg-slate-800"
              >
                Consultar mi cobertura
                <ArrowUpRight className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="animate-float-slow mt-4 rounded-2xl border border-slate-200/80 bg-white px-6 py-4 shadow-lg sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0">
            <p className="text-base font-semibold text-slate-800">
              “Cobertura 100% según plan, sin cobro adicional”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}