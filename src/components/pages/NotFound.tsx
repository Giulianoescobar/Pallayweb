import { PageHeader } from './PageShell';

export function NotFound() {
  return (
    <PageHeader>
      <p className="text-sm font-semibold text-accent-700">Error 404</p>
      <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight text-ink-900 sm:text-5xl">
        No encontramos esta página
      </h1>
      <p className="mt-5 max-w-xl text-lg text-ink-500">
        La dirección no existe o ha cambiado. Puedes volver al inicio o ir
        directamente a la página de contacto.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href="/" className="btn-primary">
          Volver al inicio
        </a>
        <a href="/contacto/" className="btn-ghost">
          Contacto
        </a>
      </div>
    </PageHeader>
  );
}
