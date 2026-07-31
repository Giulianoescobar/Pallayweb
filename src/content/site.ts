export type NavLink = {
  label: string;
  href: string;
};

export const SITE = {
  name: 'Pallayweb',

  // WhatsApp
  whatsappNumber: '51994794751',
  whatsappMessage:
    'Hola Pallayweb, deseo información sobre una página web.',

  // Contacto
  email: 'contacto@Pallayweb.com',
  phone: '+51 994794751',

  // Ubicación
  location: 'Lima, Perú',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Inicio', href: '#top' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proceso', href: '#proceso' },
  //{ label: 'Portafolio', href: '#portafolio' },
  { label: 'Planes', href: '#planes' },
  { label: 'Preguntas', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
];

export const whatsappHref = (
  message: string = SITE.whatsappMessage
) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;