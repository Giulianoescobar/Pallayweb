import { SITE, SITE_URL } from '@/content/site';
import type { Faq } from '@/content/faqs';

/**
 * Datos estructurados (JSON-LD). Reglas de este proyecto:
 *  - Solo datos reales y verificables (sin calificaciones ni reseñas propias).
 *  - Sin direcciones, teléfonos ni sucursales inventados.
 *  - Todas las URLs usan SITE_URL (una sola versión del dominio).
 */

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const abs = (path: string) => `${SITE_URL}${path}`;

export const OG_IMAGE = abs('/og-image.jpg');
export const LOGO_ICON = abs('/imagenes/cono%20pallaywebv2.png');

export type JsonLd = Record<string, unknown>;

export function organizationNode(): JsonLd {
  return {
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: SITE.name,
    url: `${SITE_URL}/`,
    description:
      'Agencia de desarrollo web: diseño de páginas web, landing pages, tiendas online, sistemas web a medida, SEO y mantenimiento.',
    logo: LOGO_ICON,
    image: OG_IMAGE,
    email: SITE.email,
    telephone: SITE.phone,
    // Solo se declara la ubicación real del negocio, sin calle ni código postal.
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lima',
      addressCountry: 'PE',
    },
    // Mercados a los que se ofrece el servicio en remoto (no implica oficinas).
    areaServed: [
      { '@type': 'Continent', name: 'América' },
      { '@type': 'Continent', name: 'Europa' },
    ],
    knowsLanguage: 'es',
    knowsAbout: [
      'Desarrollo web',
      'Diseño de páginas web',
      'Diseño UX/UI',
      'Tiendas online',
      'SEO',
      'Optimización de velocidad',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: SITE.phone,
      email: SITE.email,
      availableLanguage: 'Spanish',
    },
  };
}

export function websiteNode(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE.name,
    inLanguage: 'es',
    publisher: { '@id': ORG_ID },
  };
}

export function webPageNode(opts: {
  path: string;
  name: string;
  description: string;
  breadcrumb?: boolean;
}): JsonLd {
  return {
    '@type': 'WebPage',
    '@id': `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: 'es',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    ...(opts.breadcrumb ? { breadcrumb: { '@id': `${abs(opts.path)}#breadcrumb` } } : {}),
  };
}

export function breadcrumbNode(path: string, items: { name: string; path: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(path)}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function serviceNode(opts: { path: string; name: string; description: string }): JsonLd {
  return {
    '@type': 'Service',
    '@id': `${abs(opts.path)}#service`,
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    provider: { '@id': ORG_ID },
    areaServed: [
      { '@type': 'Continent', name: 'América' },
      { '@type': 'Continent', name: 'Europa' },
    ],
  };
}

export function faqNode(path: string, faqs: Faq[]): JsonLd {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
