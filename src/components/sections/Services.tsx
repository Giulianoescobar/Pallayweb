import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/content/services';
import {
  fadeUp,
  staggerContainer,
  viewportOnce,
  Reveal,
} from '@/lib/motion';

export function Services() {
  return (
    <section id="servicios" className="py-24 sm:py-32">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Servicios</span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-ink-900 sm:text-5xl">
            Todo lo que tu marca necesita para crecer en internet.
          </h2>
          <p className="mt-4 text-balance text-lg text-ink-500">
            Del concepto al lanzamiento. Cubrimos el ciclo completo de tu
            presencia digital con un equipo especializado en cada área.
          </p>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="card group relative flex flex-col p-6 transition-colors hover:border-brandOrange-500 hover:shadow-soft-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 text-accent-600 transition-colors group-hover:bg-brandOrange-500 group-hover:text-ink-900">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {service.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="rounded-full bg-ink-50 px-2.5 py-1 text-xs font-medium text-ink-600"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex items-center gap-4">
                  {service.href && (
                    <a
                      href={service.href}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-accent-700 hover:underline"
                      aria-label={`Más información sobre ${service.title}`}
                    >
                      Más información
                    </a>
                  )}
                  <a
                    href="#contacto"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brandOrange-700 opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-100"
                    aria-label={`Solicitar ${service.title}`}
                  >
                    Solicitar
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}