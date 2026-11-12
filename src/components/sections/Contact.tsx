import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, MessageCircle, Mail, MapPin } from 'lucide-react';
import { SITE, whatsappHref } from '@/content/site';
import { fadeUp, staggerContainer, viewportOnce, Reveal } from '@/lib/motion';

const SERVICES_OPTIONS = [
  'Página web',
  'Landing page',
  'Tienda online',
  'Sistema web',
  'SEO',
  'Mantenimiento',
  'Diseño UX/UI',
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [service, setService] = useState(SERVICES_OPTIONS[0]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '');
    const email = String(data.get('email') ?? '');
    const message = String(data.get('message') ?? '');

    // Compose a WhatsApp message with the form data and open the chat.
    const text = `Hola Pallayweb, soy ${name} (${email}).\nServicio: ${service}.\nMensaje: ${message}`;
    window.open(
      whatsappHref(text),
      '_blank',
      'noopener,noreferrer',
    );
    setSent(true);
    form.reset();
    setService(SERVICES_OPTIONS[0]);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contacto" className="py-24 sm:py-32">
      <div className="container-px">
        <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left: pitch + contact details */}
            <div className="relative flex flex-col justify-between gap-10 bg-ink-900 p-8 text-white sm:p-12">
              <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute -left-20 top-0 h-[360px] w-[360px] rounded-full bg-gradient-to-br from-accent-500/30 to-sky-500/10 blur-3xl" />
              </div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-brandOrange-500 px-3.5 py-1 text-xs font-bold text-ink-900 shadow-sm">
                  Contacto
                </span>
                <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                  Cuéntanos tu proyecto y recibe una cotización hoy.
                </h2>
                <p className="mt-4 text-white/60">
                  Te respondemos lo antes posible. Sin compromiso, sin costo
                  oculto.
                </p>
              </Reveal>

              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="flex flex-col gap-4"
              >
                {[
                  { icon: MessageCircle, label: SITE.phone, href: whatsappHref() },
                  { icon: Mail, label: SITE.email, href: `mailto:${SITE.email}` },
                  { icon: MapPin, label: SITE.location, href: undefined },
                ].map(({ icon: Icon, label, href }) => (
                  <motion.li key={label} variants={fadeUp}>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-3 text-sm text-white/80 transition-colors hover:text-white"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                          <Icon className="h-4 w-4" />
                        </span>
                        {label}
                      </a>
                    ) : (
                      <span className="flex items-center gap-3 text-sm text-white/80">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                          <Icon className="h-4 w-4" />
                        </span>
                        {label}
                      </span>
                    )}
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            {/* Right: form */}
            <div className="p-8 sm:p-12">
              <Reveal>
                <form onSubmit={onSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field label="Nombre" name="name" placeholder="Tu nombre" required autoComplete="name" />
                    <Field
                      label="Email"
                      name="email"
                      type="email"
                      placeholder="tucorreo@empresa.com"
                      required
                      autoComplete="email"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span id="servicio-label" className="text-sm font-medium text-ink-700">
                      Servicio
                    </span>
                    <div
                      role="group"
                      aria-labelledby="servicio-label"
                      className="flex flex-wrap gap-2"
                    >
                      {SERVICES_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={service === opt}
                          onClick={() => setService(opt)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            service === opt
                              ? 'bg-accent-600 text-white'
                              : 'bg-ink-50 text-ink-600 hover:bg-ink-100'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-medium text-ink-700">
                      Mensaje
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Cuéntanos sobre tu proyecto, objetivos y plazos..."
                      className="w-full resize-none rounded-xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-100"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    {sent ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        ¡Mensaje enviado!
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Enviar y abrir WhatsApp
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-ink-400">
                    Al enviar, abriremos WhatsApp con tu mensaje listo para mandar.
                  </p>
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium text-ink-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-100"
      />
    </div>
  );
}