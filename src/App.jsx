import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ObrasSociales from "./components/ObrasSociales";
import Especialidades from "./components/Especialidades";
import Nosotros from "./components/Nosotros";
import Orthotips from "./components/Orthotips";
import Ubicacion from "./components/Ubicacion";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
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