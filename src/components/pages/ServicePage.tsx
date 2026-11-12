import { ArrowRight, Check } from 'lucide-react';
import { SERVICE_PAGES, type ServicePageData } from '@/content/pages';
import { whatsappHref } from '@/content/site';
import { Faq } from '@/components/sections/Faq';
import { Breadcrumb, PageHeader } from './PageShell';

export function ServicePage({ page }: { page: ServicePageData }) {
  const related = page.related
    .map((path) => SERVICE_PAGES.find((s) => s.path === path))
    .filter((s): s is ServicePageData => Boolean(s));

  return (
    <article>
      <PageHeader>
        <Breadcrumb current={page.label} />
        <span className="eyebrow mt-6">{page.eyebrow}</span>
        <h1 className="mt-5 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-ink-900 sm:text-5xl">
          {page.h1}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-500">
          {page.intro}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a href="/contacto/" className="btn-primary">
            Solicitar cotización
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={whatsappHref(page.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            Hablar por WhatsApp
          </a>
        </div>
      </PageHeader>

      {page.sections.map((section) => (
        <section key={section.h2} className="py-8 sm:py-10">
          <div className="container-px mx-auto max-w-4xl">
            <h2 className="text-balance text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
              {section.h2}
            </h2>
            {section.paragraphs?.map((p) => (
              <p key={p} className="mt-4 text-base leading-relaxed text-ink-600">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {section.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 rounded-2xl border border-ink-100 bg-white p-4 text-sm leading-relaxed text-ink-700 shadow-soft"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-600">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      <Faq
        items={page.faqs}
        id="faq"
        eyebrow="Preguntas frecuentes"
        heading={`Preguntas frecuentes sobre ${page.label.toLowerCase()}`}
        description="¿Tienes otra duda? Escríbenos y te respondemos."
      />

      <section className="py-8 sm:py-10">
        <div className="container-px mx-auto max-w-4xl">
          <div className="rounded-3xl bg-ink-900 p-8 text-white sm:p-12">
            <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
              ¿Hablamos de tu proyecto?
            </h2>
            <p className="mt-3 max-w-xl text-white/70">
              Cuéntanos qué necesitas y te respondemos lo antes posible con una
              propuesta y presupuesto sin compromiso.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="/contacto/" className="btn-primary">
                Solicitar cotización
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={whatsappHref(page.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 pt-8 sm:pb-24">
        <div className="container-px mx-auto max-w-4xl">
          <h2 className="text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">
            Servicios relacionados
          </h2>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.path}>
                <a
                  href={r.path}
                  className="card flex h-full items-center justify-between gap-2 p-4 text-sm font-semibold text-ink-800 hover:border-brandOrange-500 hover:shadow-soft-lg"
                >
                  {r.label}
                  <ArrowRight className="h-4 w-4 shrink-0 text-ink-400" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-500">
            <a href="/#servicios" className="font-medium text-accent-700 underline underline-offset-4">
              Ver todos los servicios
            </a>{' '}
            ·{' '}
            <a href="/#planes" className="font-medium text-accent-700 underline underline-offset-4">
              Ver planes y precios
            </a>
          </p>
        </div>
      </section>
    </article>
  );
}
