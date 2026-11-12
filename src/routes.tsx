import type { ReactNode } from 'react';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { Process } from '@/components/sections/Process';
import { Technologies } from '@/components/sections/Technologies';
import { Plans } from '@/components/sections/Plans';
import { Testimonials } from '@/components/sections/Testimonials';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';
import { ServicePage } from '@/components/pages/ServicePage';
import { ContactPage } from '@/components/pages/ContactPage';
import { NotFound } from '@/components/pages/NotFound';
import { LegalPending } from '@/components/pages/LegalPending';
import { FAQS } from '@/content/faqs';
import {
  SERVICE_PAGES,
  LEGAL_PAGES,
  CONTACT_PAGE,
  HOME_META,
  NOT_FOUND_META,
} from '@/content/pages';
import type { PageMeta } from '@/seo/head';
import {
  organizationNode,
  websiteNode,
  webPageNode,
  breadcrumbNode,
  serviceNode,
  faqNode,
} from '@/seo/schema';

export type ResolvedRoute = {
  path: string;
  status: 200 | 404;
  meta: PageMeta;
  element: ReactNode;
};

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Process />
      {/* <Portfolio /> */}
      <Technologies />
      <Plans />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}

const baseNodes = () => [organizationNode(), websiteNode()];

function homeRoute(): ResolvedRoute {
  return {
    path: HOME_META.path,
    status: 200,
    element: <HomePage />,
    meta: {
      path: HOME_META.path,
      title: HOME_META.metaTitle,
      description: HOME_META.metaDescription,
      indexable: true,
      preloadImage: '/imagenes/portada.webp',
      jsonLd: [
        ...baseNodes(),
        webPageNode({
          path: HOME_META.path,
          name: HOME_META.metaTitle,
          description: HOME_META.metaDescription,
        }),
        faqNode(HOME_META.path, FAQS),
      ],
    },
  };
}

function serviceRoutes(): ResolvedRoute[] {
  return SERVICE_PAGES.map((page) => ({
    path: page.path,
    status: 200 as const,
    element: <ServicePage page={page} />,
    meta: {
      path: page.path,
      title: page.metaTitle,
      description: page.metaDescription,
      indexable: true,
      jsonLd: [
        ...baseNodes(),
        webPageNode({
          path: page.path,
          name: page.metaTitle,
          description: page.metaDescription,
          breadcrumb: true,
        }),
        breadcrumbNode(page.path, [
          { name: 'Inicio', path: '/' },
          { name: page.label, path: page.path },
        ]),
        serviceNode({
          path: page.path,
          name: page.label,
          description: page.metaDescription,
        }),
        faqNode(page.path, page.faqs),
      ],
    },
  }));
}

function contactRoute(): ResolvedRoute {
  return {
    path: CONTACT_PAGE.path,
    status: 200,
    element: <ContactPage page={CONTACT_PAGE} />,
    meta: {
      path: CONTACT_PAGE.path,
      title: CONTACT_PAGE.metaTitle,
      description: CONTACT_PAGE.metaDescription,
      indexable: true,
      jsonLd: [
        ...baseNodes(),
        {
          ...webPageNode({
            path: CONTACT_PAGE.path,
            name: CONTACT_PAGE.metaTitle,
            description: CONTACT_PAGE.metaDescription,
            breadcrumb: true,
          }),
          '@type': 'ContactPage',
        },
        breadcrumbNode(CONTACT_PAGE.path, [
          { name: 'Inicio', path: '/' },
          { name: 'Contacto', path: CONTACT_PAGE.path },
        ]),
      ],
    },
  };
}

function legalRoutes(): ResolvedRoute[] {
  return LEGAL_PAGES.map((page) => ({
    path: page.path,
    status: 200 as const,
    element: <LegalPending page={page} />,
    meta: {
      path: page.path,
      title: page.metaTitle,
      description: `${page.label}: documento en preparación, aún no disponible en su versión definitiva.`,
      indexable: false, // noindex mientras no exista el texto definitivo
      jsonLd: [],
    },
  }));
}

function notFoundRoute(path: string): ResolvedRoute {
  return {
    path,
    status: 404,
    element: <NotFound />,
    meta: {
      path,
      title: NOT_FOUND_META.metaTitle,
      description: NOT_FOUND_META.metaDescription,
      indexable: false,
      jsonLd: [],
    },
  };
}

/** Rutas indexables (se prerenderizan y entran en el sitemap). */
export function getIndexableRoutes(): ResolvedRoute[] {
  return [homeRoute(), ...serviceRoutes(), contactRoute()];
}

/** Todas las rutas que se prerenderizan (incluye las legales, que NO van al sitemap). */
export function getPrerenderRoutes(): ResolvedRoute[] {
  return [...getIndexableRoutes(), ...legalRoutes()];
}

/** Normaliza: "/seo" → "/seo/", quita "index.html", query y hash. */
export function normalizePath(input: string): string {
  let p = input.split('#')[0].split('?')[0] || '/';
  p = p.replace(/\/index\.html$/i, '/');
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/')) p = `${p}/`;
  return p;
}

export function resolveRoute(input: string): ResolvedRoute {
  const path = normalizePath(input);
  const found = getPrerenderRoutes().find((r) => r.path === path);
  return found ?? notFoundRoute(path);
}
