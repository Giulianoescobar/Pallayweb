import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, UserCheck, Globe } from 'lucide-react';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import { whatsappHref } from '@/content/site';

// Solo afirmaciones que Pallayweb ya declara en su propio contenido (Contacto y FAQ).
const TRUST = [
  { icon: MessageCircle, label: 'Cotización sin compromiso' },
  { icon: UserCheck, label: 'Atención personalizada' },
  { icon: Globe, label: 'Trabajo 100% remoto' },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-16 pb-16 sm:pt-20 sm:pb-20"
    >
      {/* Fondo */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-70" />
        <div className="absolute left-1/2 top-0 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-br from-sky-200/40 via-accent-200/30 to-transparent blur-3xl" />
      </div>

      <div className="container-px mx-auto max-w-7xl">
        
        {/* Insignia arriba */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mb-4"
        >
          <motion.div variants={fadeUp}>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
              Agencia de desarrollo web premium
            </span>
          </motion.div>
        </motion.div>

        {/* 1. SECCIÓN SUPERIOR: Titular e Imagen original */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={fadeUp}
              className="text-balance text-3xl font-bold leading-[1.08] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl"
            >
              Páginas web profesionales que transmiten{' '}
              <span className="bg-gradient-to-r from-accent-600 to-sky-600 bg-clip-text text-transparent">
                confianza
              </span>{' '}
              y convierten visitantes en clientes.
            </motion.h1>
          </motion.div>

          {/* Imagen LCP: visible desde el primer render (sin fundido) para mejorar la carga percibida. */}
          <div className="overflow-hidden rounded-3xl border border-ink-100 shadow-xl">
            <img
              src="/imagenes/portada.webp"
              alt="Ilustración de una página web mostrada en un monitor, un portátil y una tableta"
              width={1376}
              height={768}
              {...{ fetchpriority: 'high' }}
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* 2. SECCIÓN INTERMEDIA: Texto a la izq / Botones a la der (misma altura) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mt-8 grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-12"
        >
          {/* Texto descriptivo */}
          <motion.p
            variants={fadeUp}
            className="text-balance text-base leading-relaxed text-ink-500 sm:text-lg"
          >
            Diseñamos y desarrollamos páginas web, landing pages, tiendas online y
            sistemas web premium. Rápidos, elegantes y optimizados para Google.
          </motion.p>

          {/* Botones al lado derecho */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col gap-3 sm:flex-row sm:items-center lg:justify-start"
          >
            <a 
              href="/#contacto"
              className="inline-flex items-center gap-2 rounded-full bg-brandOrange-500 px-6 py-3 font-semibold text-ink-900 hover:bg-brandOrange-600 transition-colors justify-center shadow-md"
            >
              Solicitar cotización
              <ArrowRight className="h-4 w-4 text-ink-900" />
            </a>

            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost justify-center"
            >
              Hablar por WhatsApp
            </a>
          </motion.div>
        </motion.div>

        {/* 3. PUNTOS DE CONFIANZA: Alineados horizontalmente con iconos más grandes */}
        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-ink-100/60 pt-6 text-sm font-medium text-ink-700"
        >
          {TRUST.map(({ icon: Icon, label }) => (
            <motion.li key={label} variants={fadeUp} className="flex items-center gap-3">
              {/* Iconos ampliados a h-6 w-6 (24px) con fondo leve para mayor presencia */}
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-50 text-accent-600 border border-accent-100">
                <Icon className="h-5 w-5" />
              </div>
              <span>{label}</span>
            </motion.li>
          ))}
        </motion.ul>

      </div>

      {/* SECCIÓN INFERIOR: Monitor / Navegador con Boceto UI */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={viewportOnce}
        className="container-px mt-12 sm:mt-16"
      >
        <div
          aria-hidden="true"
          className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-2xl"
        >
          <div className="flex items-center gap-2 border-b border-ink-100 bg-slate-100 px-5 py-3">
            <span className="h-3 w-3 rounded-full bg-red-500"></span>
            <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
            <span className="h-3 w-3 rounded-full bg-green-500"></span>

            <div className="ml-4 flex-1 rounded-lg bg-white px-4 py-1.5 text-center text-xs font-medium text-slate-500 shadow-sm border border-slate-200/60 max-w-md mx-auto">
              🔒 https://www.tudominio.com
            </div>
          </div>

          <div className="bg-slate-900 text-slate-100 p-6 sm:p-10 select-none">
            <div className="flex items-center justify-between border-b border-slate-800 pb-6 mb-8">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-lg">
                  P
                </div>
                <div>
                  <div className="text-sm font-semibold tracking-wide text-white">Plataforma Web SaaS</div>
                  <div className="text-xs text-slate-400">Sistema Optimizado • Rendimiento 99.8%</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 rounded-2xl bg-slate-800/60 border border-slate-700/50 p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-lg font-bold text-white">Métricas de Conversión y Tráfico</p>
                    <p className="text-xs text-slate-400 mt-1">Carga ultra rápida optimizada para motores de búsqueda</p>
                  </div>
                  <span className="text-xs bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2.5 py-1 rounded-lg font-medium">
                    +148% Conversiones
                  </span>
                </div>

                <div className="h-32 w-full flex items-end gap-2 pt-4 border-b border-slate-700/50 pb-2">
                  <div className="bg-sky-500/20 w-full h-[35%] rounded-t-md"></div>
                  <div className="bg-sky-500/30 w-full h-[50%] rounded-t-md"></div>
                  <div className="bg-sky-500/40 w-full h-[40%] rounded-t-md"></div>
                  <div className="bg-sky-500/60 w-full h-[70%] rounded-t-md"></div>
                  <div className="bg-gradient-to-t from-sky-500 to-blue-400 w-full h-[95%] rounded-t-md shadow-lg shadow-sky-500/20"></div>
                  <div className="bg-sky-500/50 w-full h-[80%] rounded-t-md"></div>
                  <div className="bg-sky-500/70 w-full h-[88%] rounded-t-md"></div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-6 text-center">
                  <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
                    <div className="text-xs text-slate-400">Velocidad</div>
                    <div className="text-base font-bold text-emerald-400">0.4s</div>
                  </div>
                  <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
                    <div className="text-xs text-slate-400">SEO Score</div>
                    <div className="text-base font-bold text-sky-400">100/100</div>
                  </div>
                  <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
                    <div className="text-xs text-slate-400">Diseño UX</div>
                    <div className="text-base font-bold text-amber-400">Premium</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="rounded-2xl bg-slate-800/60 border border-slate-700/50 p-5">
                  <p className="text-sm font-semibold text-white">Diseño UI/UX Adaptativo</p>
                  <p className="text-xs text-slate-400 mt-1">Estructura pensada para móvil y escritorio de alto nivel.</p>
                </div>
                <div className="rounded-2xl bg-slate-800/60 border border-slate-700/50 p-5">
                  <p className="text-sm font-semibold text-white">Código Limpio y Rápido</p>
                  <p className="text-xs text-slate-400 mt-1">Desarrollado con tecnologías modernas y seguras.</p>
                </div>
                <div className="rounded-2xl bg-slate-800/60 border border-slate-700/50 p-5">
                  <p className="text-sm font-semibold text-white">Enfoque en Conversión</p>
                  <p className="text-xs text-slate-400 mt-1">Transformamos visitantes en clientes recurrentes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-ink-400">
          Maqueta ilustrativa con datos de ejemplo.
        </p>
      </motion.div>
    </section>
  );
}