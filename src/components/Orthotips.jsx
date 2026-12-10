import { ORTHOTIPS } from "../data/clinicData";

export default function Orthotips() {
  return (
    <section id="orthotips" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
            Orthotips & Cuidado Diario
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Claves para cuidar tu tratamiento
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Recomendaciones prácticas para mantener la higiene y acompañar la
            evolución de tu sonrisa día a día.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ORTHOTIPS.map((tip) => (
            <div
              key={tip.number}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-sm font-extrabold text-amber-700">
                {tip.number}
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-900">
                {tip.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {tip.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}