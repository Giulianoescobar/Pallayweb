export type Tech = { name: string };

/**
 * Tecnologías mostradas en la web. Solo se publican las que están
 * respaldadas por el propio proyecto de Pallayweb (React, TypeScript,
 * Tailwind CSS, Vite y Framer Motion).
 */
export const TECH_STACK: Tech[] = [
  { name: 'React' },
  { name: 'TypeScript' },
  { name: 'Tailwind CSS' },
  { name: 'Vite' },
  { name: 'Framer Motion' },
];

/**
 * PENDIENTES DE CONFIRMAR por el titular: estaban publicadas como
 * "Tecnologías que dominamos" pero no hay evidencia en el proyecto de que
 * Pallayweb las ofrezca. NO se muestran. Pásalas a TECH_STACK solo si el
 * negocio puede prestar servicios reales con ellas.
 */
export const TECH_PENDING_CONFIRMATION: Tech[] = [
  { name: 'Next.js' },
  { name: 'Node.js' },
  { name: 'Supabase' },
  { name: 'Stripe' },
  { name: 'Vercel' },
  { name: 'Figma' },
  { name: 'WordPress' },
];
