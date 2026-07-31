export type Step = {
  number: string;
  title: string;
  description: string;
};

export const PROCESS_STEPS: Step[] = [
  {
    number: '01',
    title: 'Descubrimiento',
    description:
      'Entendemos tu negocio, objetivos y usuarios. Definimos alcance, plazos y presupuesto sin sorpresas.',
  },
  {
    number: '02',
    title: 'Diseño',
    description:
      'Creamos prototipos y un design system coherente. Validamos contigo antes de escribir una sola línea.',
  },
  {
    number: '03',
    title: 'Desarrollo',
    description:
      'Programamos con estándares modernos, código limpio y entregas incrementales para que veas avances reales.',
  },
  {
    number: '04',
    title: 'Lanzamiento',
    description:
      'Optimizamos velocidad y SEO, desplegamos en tu dominio y te capacitamos para editar el contenido.',
  },
];
