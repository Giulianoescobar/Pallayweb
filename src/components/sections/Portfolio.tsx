import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/content/portfolio';
import { fadeUp, staggerContainer, viewportOnce, Reveal } from '@/lib/motion';

export function Portfolio() {
  return (
    <section id="portafolio" className="py-24 sm:py-32">
      <div className="container-px">
        <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Portafolio</span>
            <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-ink-900 sm:text-5xl">
              Trabajo que habla por sí solo.
            </h2>
          </div>
          <p className="max-w-sm text-ink-500">
            Una selección de proyectos recientes. Cada uno, diseñado a medida
            para los objetivos de cada cliente.
          </p>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {PROJECTS.map((project) => (
            <motion.article
              key={project.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="card group overflow-hidden hover:border-accent-200 hover:shadow-soft-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-ink-100">
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.category}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink-700 backdrop-blur">
                  {project.category}
                </span>
              </div>
              <div className="flex flex-col gap-3 p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-ink-900">
                    {project.title}
                  </h3>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-50 text-ink-500 transition-colors group-hover:bg-accent-500 group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-ink-500">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-ink-50 px-2.5 py-1 text-xs font-medium text-ink-600"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
