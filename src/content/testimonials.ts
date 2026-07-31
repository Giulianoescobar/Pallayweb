export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  initials: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'María Fernández',
    role: 'Fundadora',
    company: 'Aurora Studio',
    quote:
      'Pallayweb transformó nuestra marca en una web que enamora. El proceso fue claro y el resultado superó lo que imaginábamos.',
    initials: 'MF',
  },
  {
    name: 'Diego Martínez',
    role: 'CEO',
    company: 'Mercado Norte',
    quote:
      'Nuestra tienda online vendió un 40% más en el primer trimestre. La velocidad y el checkout hicieron la diferencia.',
    initials: 'DM',
  },
  {
    name: 'Lucía Romero',
    role: 'Directora',
    company: 'Clínica Vida',
    quote:
      'El sistema de reservas nos ahorra horas cada semana. Profesionalismo de principio a fin y soporte excelente.',
    initials: 'LR',
  },
  {
    name: 'Tomás Iglesias',
    role: 'Emprendedor',
    company: 'Verde Jardín',
    quote:
      'Como negocio local, ahora aparecemos en Google y recibimos cotizaciones todos los días. Inversión que se pagó sola.',
    initials: 'TI',
  },
];
