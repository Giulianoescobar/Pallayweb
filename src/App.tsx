import { Navbar } from '@/components/Navbar';
import { WhatsAppFloating } from '@/components/WhatsApp';
import { Footer } from '@/components/sections/Footer';
import { resolveRoute } from '@/routes';

/**
 * La misma aplicación se usa en el prerenderizado (servidor) y en el navegador.
 * La página a mostrar se decide por la ruta, de modo que el HTML generado en
 * el build y el que hidrata el cliente coinciden.
 */
export default function App({ path }: { path: string }) {
  const route = resolveRoute(path);

  return (
    <div className="min-h-screen bg-white text-ink-900 antialiased">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-900 focus:shadow-soft-lg"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">{route.element}</main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
