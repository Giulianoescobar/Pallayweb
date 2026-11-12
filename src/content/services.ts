import {
  LayoutTemplate,
  Rocket,
  ShoppingCart,
  Network,
  Search,
  Gauge,
  Wrench,
  PenTool,
  type LucideIcon,
} from 'lucide-react';

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  /** Página de detalle del servicio (si existe) */
  href?: string;
};

export const SERVICES: Service[] = [
  {
    icon: LayoutTemplate,
    title: 'Páginas web profesionales',
    href: '/diseno-de-paginas-web/',
    description:
      'Sitios institucionales y corporativos diseñados para comunicar tu marca y generar confianza desde el primer scroll.',
    features: ['Diseño a medida', 'Responsive', 'CMS editable'],
  },
  {
    icon: Rocket,
    title: 'Landing pages',
    href: '/landing-pages/',
    description:
      'Páginas enfocadas en la conversión para campañas y lanzamientos, optimizadas para que cada visitante actúe.',
    features: ['Copywriting', 'A/B testing', 'Alta velocidad'],
  },
  {
    icon: ShoppingCart,
    title: 'Tiendas online',
    href: '/tiendas-online/',
    description:
      'E-commerce completo con pasarela de pago, gestión de inventario y una experiencia de compra fluida.',
    features: ['Pasarelas de pago', 'Gestión de stock', 'Checkout optimizado'],
  },
  {
    icon: Network,
    title: 'Sistemas web',
    href: '/desarrollo-web-a-medida/',
    description:
      'Plataformas y paneles a medida: CRM, reservas, intranets y herramientas internas para tu operación.',
    features: ['Panel admin', 'APIs', 'Roles y permisos'],
  },
  {
    icon: Search,
    title: 'Posicionamiento SEO',
    href: '/seo-posicionamiento-web/',
    description:
      'Estrategia técnica y de contenido para aparecer en Google y atraer tráfico cualificado de forma sostenible.',
    features: ['SEO técnico', 'Keyword research', 'Reportes mensuales'],
  },
  {
    icon: Gauge,
    title: 'Optimización de velocidad',
    description:
      'Mejoramos los Core Web Vitals y los tiempos de carga para una experiencia instantánea y mejor SEO.',
    features: ['Core Web Vitals', 'Lazy loading', 'CDN global'],
  },
  {
    icon: Wrench,
    title: 'Mantenimiento web',
    href: '/mantenimiento-web/',
    description:
      'Soporte continuo, actualizaciones de seguridad y mejoras para que tu sitio siempre esté al día.',
    features: ['Backups', 'Seguridad', 'Soporte prioritario'],
  },
  {
    icon: PenTool,
    title: 'Diseño UX/UI',
    description:
      'Interfaces intuitivas y elegantes centradas en el usuario, validadas con prototipos antes de programar.',
    features: ['Prototipado', 'Design system', 'User testing'],
  },
];
