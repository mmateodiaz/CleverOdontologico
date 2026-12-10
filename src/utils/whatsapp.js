import { CLINIC_INFO } from "../data/clinicData";

export function buildWhatsAppLink({ servicio, obraSocial } = {}) {
  let texto = `Hola ${CLINIC_INFO.name}! Quisiera consultar para sacar un turno`;

  if (servicio) {
    texto += ` de ${servicio}`;
  }
  if (obraSocial) {
    texto += ` con obra social ${obraSocial}`;
  }

  texto += ".";
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(texto)}`;
}