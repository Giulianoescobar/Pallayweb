import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { PLANS } from '@/content/plans';
import { fadeUp, staggerContainer, viewportOnce, Reveal } from '@/lib/motion';
import { whatsappHref } from '@/content/site';

export function Plans() {
  return (
    <section id="planes" className="py-24 sm:py-32">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Planes</span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-ink-900 sm:text-5xl">
            Precios claros. Sin letra chica.
          </h2>
          <p className="mt-4 text-balance text-lg text-ink-500">
            Elige el punto de partida ideal. Todo es personalizable según las
            necesidades reales de tu proyecto.
          </p>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            return (
              <motion.article
                key={plan.name}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className={`card relative flex flex-col p-8 transition-all ${
                  plan.highlighted
                    ? 'border-accent-300 shadow-glow ring-1 ring-accent-200'
                    : 'border-brandOrange-500/40 hover:border-brandOrange-500 hover:shadow-soft-lg'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brandOrange-500 px-3.5 py-1 text-xs font-bold text-ink-900 shadow-md">
                    Recomendado
                  </span>
                )}
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-50 text-accent-600">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-semibold text-ink-900">
                    {plan.name}
                  </h3>
                </div>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-bold tracking-tight text-ink-900">
                    {plan.price}
                  </span>
                  <span className="text-sm font-medium text-ink-400">
                    {plan.period}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  {plan.description}
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-ink-700"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-600">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={
                    plan.highlighted
                      ? '#contacto'
                      : whatsappHref(`Hola Pallayweb, me interesa el plan ${plan.name}.`)
                  }
                  target={plan.highlighted ? undefined : '_blank'}
                  rel={plan.highlighted ? undefined : 'noopener noreferrer'}
                  className={`mt-8 ${plan.highlighted ? 'btn-primary' : 'btn-ghost'}`}
                >
                  {plan.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.article>
            );
          })}
        </motion.div>
        <p className="mt-6 text-center text-sm text-ink-500">
          Precios expresados en dólares estadounidenses (USD).
        </p>
      </div>
    </section>
  );
}