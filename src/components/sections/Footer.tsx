import { Sparkles, ArrowUpRight } from 'lucide-react';
import { SITE, NAV_LINKS, whatsappHref } from '@/content/site';
import { SERVICE_NAV } from '@/content/pages';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-100 bg-white">
      <div className="container-px py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <a href="/#top" className="flex items-center gap-2" aria-label="Pallayweb inicio">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-900 text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="text-lg font-bold tracking-tight text-ink-900">
                {SITE.name}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">
              Agencia de desarrollo web premium. Diseñamos experiencias digitales
              que transmiten confianza y convierten.
            </p>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost mt-6 w-fit"
            >
              Hablemos
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-900">Navegación</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-500 transition-colors hover:text-accent-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-900">Servicios</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {SERVICE_NAV.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    className="text-sm text-ink-500 transition-colors hover:text-accent-600"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-900">Contacto</h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-ink-500">
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-accent-600">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-600"
                >
                  {SITE.phone}
                </a>
              </li>
              <li>{SITE.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink-100 pt-6 sm:flex-row">
          <p className="text-xs text-ink-400" suppressHydrationWarning>
            © {year} {SITE.name}. Todos los derechos reservados.
          </p>
          <div className="flex gap-5 text-xs text-ink-400">
            <a href="/contacto/" className="hover:text-accent-600">
              Contacto y cotizaciones
            </a>
            {/* Privacidad y Términos: las rutas /politica-de-privacidad/ y /terminos-y-condiciones/
                existen pero con el documento "en preparación" (noindex). Agrega aquí sus enlaces
                (usa LEGAL_PAGES de src/content/pages.ts) cuando los textos definitivos estén revisados. */}
          </div>
        </div>
      </div>
    </footer>
  );
}
