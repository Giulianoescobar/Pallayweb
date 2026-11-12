import type { ReactNode } from 'react';

/** Cabecera común de las páginas interiores (mismo fondo y estilo que el Hero). */
export function PageHeader({ children }: { children: ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-28 pb-10 sm:pt-36 sm:pb-14">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-70" />
        <div className="absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-br from-sky-200/40 via-accent-200/30 to-transparent blur-3xl" />
      </div>
      <div className="container-px mx-auto max-w-4xl">{children}</div>
    </section>
  );
}

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Ruta de navegación" className="text-sm text-ink-500">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <a href="/" className="hover:text-accent-600">
            Inicio
          </a>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="font-medium text-ink-700">
          {current}
        </li>
      </ol>
    </nav>
  );
}
