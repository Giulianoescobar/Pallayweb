import { Check, type LucideIcon } from 'lucide-react';

export type Plan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  icon: LucideIcon;
};

export const PLANS: Plan[] = [
  {
    name: 'Emprende',
    price: 'S/. 399',
    period: 'SOLES',
    description: 'Ideal para pequeños negocios que desean conseguir más clientes por Internet.',
    features: [
      '1 página optimizada',
      'Diseño responsive',
      'Formulario de contacto',
      'SEO básico on-page',
      'Entrega en 7 días',
    ],
    cta: 'Comenzar ahora',
    icon: Check,
  },
  {
    name: 'Negocio',
    price: 'S/. 799',
    period: 'SOLES',
    description: 'La opción más elegida por empresas que necesitan un sitio completo y escalable.',
    features: [
      'Hasta 6 páginas',
      'Diseño UX/UI a medida',
      'Administrador de contenido',
      'SEO técnico + velocidad',
      'Integración WhatsApp',
      'Soporte 30 días',
    ],
    cta: 'Elegir Negocio',
    highlighted: true,
    icon: Check,
  },
  {
    name: 'Empresa',
    period: 'SOLES. DESDE..',
    price: 'S/. 1299',
    period: 'SOLES. DESDE..',
    description: 'Tiendas online, sistemas web o plataformas con necesidades avanzadas.',
    features: [
      'Páginas ilimitadas',
      'E-commerce / sistema a medida',
      'APIs e integraciones',
      'SEO avanzado + analytics',
      'Mantenimiento incluido',
      'Soporte prioritario',
    ],
    cta: 'Solicitar cotización',
    icon: Check,
  },
];
