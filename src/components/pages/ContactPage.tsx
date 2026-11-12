import { Check } from 'lucide-react';
import type { ContactPageData } from '@/content/pages';
import { Contact } from '@/components/sections/Contact';
import { Breadcrumb, PageHeader } from './PageShell';

export function ContactPage({ page }: { page: ContactPageData }) {
  return (
    <>
      <PageHeader>
        <Breadcrumb current="Contacto" />
        <h1 className="mt-6 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-ink-900 sm:text-5xl">
          {page.h1}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-500">
          {page.intro}
        </p>
      </PageHeader>

      <section className="py-8 sm:py-10">
        <div className="container-px mx-auto grid max-w-4xl grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink-900">
              Qué información nos ayuda a cotizar mejor
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {page.checklist.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-600">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink-900">
              Qué ocurre después
            </h2>
            <ol className="mt-5 flex flex-col gap-3">
              {page.after.map((item, i) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink-900 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
