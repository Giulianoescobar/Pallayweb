export type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  accent: string;
};

// Placeholders — reemplaza `image` por tu captura real (1200×900 recomendado).
export const PROJECTS: Project[] = [
  {
    title: 'Aurora Studio',
    category: 'Landing page',
    description: 'Sitio de marca personal para un estudio de diseño con animaciones inmersivas.',
    tags: ['Diseño', 'Framer Motion', 'SEO'],
    image: 'https://images.pexels.com/photos/3781338/pexels-photo-3781338.jpeg?auto=compress&cs=tinysrgb&w=1200',
    accent: 'from-accent-500/20 to-sky-300/10',
  },
  {
    title: 'Mercado Norte',
    category: 'Tienda online',
    description: 'E-commerce de productos regionales con checkout en un solo paso y 3.2s de carga.',
    tags: ['E-commerce', 'Pagos', 'Velocidad'],
    image: 'https://images.pexels.com/photos/4464821/pexels-photo-4464821.jpeg?auto=compress&cs=tinysrgb&w=1200',
    accent: 'from-sky-400/20 to-accent-300/10',
  },
  {
    title: 'Clinica Vida',
    category: 'Sistema web',
    description: 'Panel de reservas y gestión de pacientes para una red de clínicas.',
    tags: ['Sistema', 'Dashboard', 'API'],
    image: 'https://images.pexels.com/photos/4464821/pexels-photo-4464821.jpeg?auto=compress&cs=tinysrgb&w=1200',
    accent: 'from-accent-400/20 to-sky-200/10',
  },
  {
    title: 'Verde Jardín',
    category: 'Página web',
    description: 'Catálogo web para un vivero con catálogo filtrable y formulario de cotización.',
    tags: ['CMS', 'Responsive', 'SEO'],
    image: 'https://images.pexels.com/photos/3781338/pexels-photo-3781338.jpeg?auto=compress&cs=tinysrgb&w=1200',
    accent: 'from-sky-300/20 to-accent-200/10',
  },
];
