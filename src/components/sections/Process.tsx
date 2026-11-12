import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '@/content/process';
import { fadeUp, staggerContainer, viewportOnce, Reveal } from '@/lib/motion';

export function Process() {
  return (
    <section id="proceso" className="relative overflow-hidden bg-ink-50 py-24 sm:py-32">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Proceso</span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-ink-900 sm:text-5xl">
            Un método claro, sin sorpresas.
          </h2>
          <p className="mt-4 text-balance text-lg text-ink-500">
            Cuatro fases que te mantienen al tanto en cada paso. Tú apruebas,
            nosotros ejecutamos.
          </p>
        </Reveal>

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-ink-100 bg-ink-100 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROCESS_STEPS.map((step) => (
            <motion.li
              key={step.number}
              variants={fadeUp}
              className="group relative flex flex-col gap-4 bg-white p-8 transition-colors hover:bg-accent-50/40"
            >
              <span aria-hidden="true" className="text-5xl font-bold tracking-tight text-ink-100 transition-colors group-hover:text-accent-200">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold text-ink-900">{step.title}</h3>
              <p className="text-sm leading-relaxed text-ink-500">
                {step.description}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
