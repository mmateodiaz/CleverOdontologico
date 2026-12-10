import { CLINIC_INFO } from "../data/clinicData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-900 py-10 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div>
          <p className="text-base font-bold text-white">{CLINIC_INFO.name}</p>
          <p className="mt-1 text-xs text-slate-400">
            {CLINIC_INFO.address} · Tel: {CLINIC_INFO.phoneDisplay}
          </p>
        </div>

        <p className="text-xs text-slate-400">
          © {year} {CLINIC_INFO.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}