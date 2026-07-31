import { TECH_STACK } from '@/content/technologies';
import { Reveal } from '@/lib/motion';

export function Technologies() {
  // Duplicate the list to create a seamless marquee loop.
  const loop = [...TECH_STACK, ...TECH_STACK];

  return (
    <section className="border-y border-ink-100 bg-white py-16 sm:py-20">
      <div className="container-px">
        <Reveal className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-ink-400">
            Tecnologías que dominamos
          </p>
        </Reveal>
      </div>

      <div className="mask-fade-x mt-10 overflow-hidden">
        <div className="flex w-max animate-marquee gap-12 px-6">
          {loop.map((tech, i) => (
            <span
              key={`${tech.name}-${i}`}
              className="shrink-0 text-2xl font-bold tracking-tight text-ink-300 transition-colors hover:text-ink-700 sm:text-3xl"
            >
              {tech.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
