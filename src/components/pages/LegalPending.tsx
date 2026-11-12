import { SITE } from '@/content/site';
import type { LegalPageData } from '@/content/pages';
import { Breadcrumb, PageHeader } from './PageShell';

/** Página legal preparada, a la espera de su redacción y revisión legal definitiva. */
export function LegalPending({ page }: { page: LegalPageData }) {
  return (
    <>
      <PageHeader>
        <Breadcrumb current={page.label} />
        <h1 className="mt-6 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-ink-900 sm:text-5xl">
          {page.h1}
        </h1>
      </PageHeader>
      <section className="pb-20 pt-4 sm:pb-24">
        <div className="container-px mx-auto max-w-4xl">
          <div role="note" className="rounded-2xl border border-brandOrange-500/40 bg-brandOrange-50 p-6 text-ink-800">
            <h2 className="text-lg font-bold text-ink-900">Documento en preparación</h2>
            <p className="mt-2 text-sm leading-relaxed">
              Este documento aún no está disponible en su versión definitiva. Se
              publicará aquí una vez redactado y revisado legalmente. Mientras tanto,
              no debe interpretarse como una política ni como un contrato vigente.
            </p>
          </div>
          {page.facts.length > 0 && (
            <>
              <h2 className="mt-10 text-xl font-bold text-ink-900">Información provisional</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-700">
                {page.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </>
          )}
          <p className="mt-10 text-sm text-ink-600">
            Para cualquier consulta, escríbenos a{' '}
            <a className="font-medium text-accent-700 underline underline-offset-4" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
