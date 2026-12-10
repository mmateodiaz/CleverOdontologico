import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TurnoRapido from "./components/TurnoRapido";
import ObrasSociales from "./components/ObrasSociales";
import Especialidades from "./components/Especialidades";
import Nosotros from "./components/Nosotros";
import Orthotips from "./components/Orthotips";
import Ubicacion from "./components/Ubicacion";
import Footer from "./components/Footer";

export default function App() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-slate-50 text-slate-900">
      <div
        className="fixed top-0 left-0 z-50 h-1 bg-gradient-to-r from-sky-500 via-cyan-400 to-amber-400 transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
      <Navbar />
      <main className="w-full flex-1">
        <Hero />
        <TurnoRapido />
        <ObrasSociales />
        <Especialidades />
        <Nosotros />
        <Orthotips />
        <Ubicacion />
      </main>
      <Footer />
    </div>
  );
}