import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '@/content/testimonials';
import { fadeUp, staggerContainer, viewportOnce, Reveal } from '@/lib/motion';

export function Testimonials() {
  // No se muestra la sección hasta que existan testimonios reales y verificables.
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-ink-900 py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-br from-accent-500/20 via-sky-500/10 to-transparent blur-3xl" />
      </div>

      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80">
            Testimonios
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight sm:text-5xl">
            Clientes que volvieron a confiar en nosotros.
          </h2>
          <p className="mt-4 text-balance text-lg text-white/60">
            La mejor prueba de nuestro trabajo son los resultados de quienes ya
            trabajan con Pallayweb.
          </p>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {TESTIMONIALS.map((t) => (
            <motion.figure
              key={t.name}
              variants={fadeUp}
              className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-colors hover:border-white/20 hover:bg-white/[0.07]"
            >
              <div className="flex gap-1" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-brandOrange-500 text-brandOrange-500"
                  />
                ))}
              </div>
              <blockquote className="text-balance text-lg leading-relaxed text-white/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent-500 to-sky-500 text-sm font-semibold text-white">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-white/50">
                    {t.role} · {t.company}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}