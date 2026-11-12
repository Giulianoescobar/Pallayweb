import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQS, type Faq as FaqItem } from '@/content/faqs';
import { Reveal } from '@/lib/motion';

type FaqProps = {
  items?: FaqItem[];
  id?: string;
  eyebrow?: string;
  heading?: string;
  description?: string;
};

export function Faq({
  items = FAQS,
  id = 'faq',
  eyebrow = 'Preguntas frecuentes',
  heading = 'Resolvemos tus dudas antes de empezar.',
  description = '¿No encuentras lo que buscas? Escríbenos por WhatsApp y te respondemos en minutos.',
}: FaqProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id={id} className="py-24 sm:py-32">
      <div className="container-px">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.4fr]">
          <Reveal>
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-4 text-ink-500">{description}</p>
          </Reveal>

          <Reveal className="flex flex-col">
            {items.map((faq, i) => {
              const isOpen = open === i;
              const panelId = `${id}-panel-${i}`;
              const buttonId = `${id}-button-${i}`;
              return (
                <div
                  key={faq.q}
                  className="border-b border-ink-100 first:border-t"
                >
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                    >
                      <span className="text-base font-semibold text-ink-900 sm:text-lg">
                        {faq.q}
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink-50 text-ink-600 transition-transform duration-300 ${
                          isOpen ? 'rotate-45 bg-accent-500 text-white' : ''
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  {/*
                    La respuesta SIEMPRE está en el HTML (aunque esté plegada) para que
                    buscadores y sistemas de IA puedan leerla. Solo se anima su altura.
                  */}
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    initial={false}
                    animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    style={isOpen ? undefined : { visibility: 'hidden' }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 pr-10 text-sm leading-relaxed text-ink-500">
                      {faq.a}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
