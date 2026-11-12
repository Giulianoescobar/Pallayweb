export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  initials: string;
};

/**
 * Agrega aquí ÚNICAMENTE testimonios reales, con permiso del cliente y
 * verificables. Mientras esté vacío, la sección no se muestra en la web.
 *
 * Los testimonios de ejemplo que había antes (Aurora Studio, Mercado Norte,
 * Clínica Vida, Verde Jardín) se retiraron porque no se podían acreditar.
 */
export const TESTIMONIALS: Testimonial[] = [];
