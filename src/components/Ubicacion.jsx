import { MapPin, Phone, ExternalLink, Navigation } from "lucide-react";
import { CLINIC_INFO } from "../data/clinicData";

export default function Ubicacion() {
  const mapEmbedSrc =
    "https://www.google.com/maps?q=Zapican+3090,+Cordoba,+Argentina&output=embed";

  return (
    <section id="ubicacion" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
              Ubicación y Contacto
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Visitános en Córdoba
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Coordiná tu turno por teléfono o WhatsApp y acercate al centro.
            </p>

            <div className="mt-7 space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-500" />
                <div>
                  <p className="font-semibold text-slate-900">Dirección</p>
                  <p className="text-slate-600">
                    {CLINIC_INFO.address} ({CLINIC_INFO.postalCode})
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sky-500" />
                <div>
                  <p className="font-semibold text-slate-900">Teléfono / WhatsApp</p>
                  <p className="text-slate-600">{CLINIC_INFO.phoneDisplay}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                <ExternalLink className="mt-0.5 h-5 w-5 shrink-0 text-sky-500" />
                <div>
                  <p className="font-semibold text-slate-900">Instagram</p>
                  <a
                    href={CLINIC_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-600 hover:underline"
                  >
                    {CLINIC_INFO.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <Navigation className="h-4 w-4" />
              Abrir en Google Maps
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              <iframe
                title="Mapa de Centro Odontológico Clever"
                src={mapEmbedSrc}
                className="h-80 w-full sm:h-96"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}