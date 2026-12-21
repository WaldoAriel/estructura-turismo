export interface MenuItem {
  label: string
  href?: string
  iconKey?: string
  children?: MenuItem[]
  description?: string
}

export interface TopMenuItem extends MenuItem {
  basePath?: string
}

export interface DropdownMenuSection extends MenuItem {
  basePath: string
  viewAllLabel?: string
  layout: 'info' | 'hacer' | 'visitar'
  children: MenuItem[]
}

export const topMenuItems: TopMenuItem[] = [
  { label: 'Eventos', href: '/eventos', basePath: '/eventos' },
  { label: 'Dónde Comer', href: '/gastronomia', basePath: '/gastronomia' },
  { label: 'Dónde Dormir', href: '/alojamientos', basePath: '/alojamientos' },
]

export const dropdownMenuSections: DropdownMenuSection[] = [
  {
    label: 'Información',
    basePath: '/informacion',
    layout: 'info',
    children: [
      { label: 'Sobre Santa Rosa', href: '/informacion/sobre-santa-rosa', iconKey: 'sobre' },
      { label: 'Cómo llegar', href: '/informacion/como-llegar', iconKey: 'llegar' },
      { label: 'Mapas y planos', href: '/informacion/mapas', iconKey: 'mapas' },
      { label: 'Agencias de viajes', href: '/informacion/agencias', iconKey: 'agencias' },
      { label: 'Teléfonos útiles', href: '/informacion/telefonos', iconKey: 'telefonos' },
      { label: 'Galería fotográfica', href: '/informacion/galeria', iconKey: 'galeria' },
      { label: 'Preguntas frecuentes', href: '/informacion/faq', iconKey: 'faq' },
      { label: 'Contacto', href: '/informacion/contacto', iconKey: 'contacto' },
    ],
  },
  {
    label: 'Qué Hacer',
    href: '/hacer',
    basePath: '/hacer',
    viewAllLabel: 'Ver todo Qué Hacer',
    layout: 'hacer',
    children: [
      {
        label: 'Cicloturismo',
        href: '/hacer/cicloturismo',
        iconKey: 'cicloturismo',
        description: 'Circuitos serranos y recorridos sobre ruedas',
      },
      {
        label: 'Cabalgatas',
        href: '/hacer/cabalgatas',
        iconKey: 'cabalgatas',
        description: 'Travesías guiadas por senderos y miradores',
      },
      {
        label: 'Senderismo',
        href: '/hacer/senderismo',
        iconKey: 'senderismo',
        description: 'Caminatas por bosques, arroyos y sierras',
      },
      {
        label: 'Nuestra Historia',
        href: '/hacer/historia',
        iconKey: 'historia',
        description: 'Raíces comechingonas y patrimonio local',
      },
    ],
  },
  {
    label: 'Qué Visitar',
    href: '/visitar',
    basePath: '/visitar',
    viewAllLabel: 'Ver todo Qué Visitar',
    layout: 'visitar',
    children: [
      {
        label: 'Descubrí la naturaleza',
        href: '/visitar/naturaleza',
        children: [
          { label: 'Cerro Vía Crucis', href: '/visitar/naturaleza/cerro-via-crucis' },
          { label: 'Reserva Natural La Cascada', href: '/visitar/naturaleza/reserva-natural-la-cascada' },
          { label: 'Desafío Aguarayba', href: '/visitar/naturaleza/desafio-aguarayba' },
          { label: 'Circuito del Arroyo Seco', href: '/visitar/naturaleza/circuito-del-arroyo-seco' },
          { label: 'Costanera y Balnearios', href: '/visitar/naturaleza/costanera-y-balnearios' },
        ],
      },
      {
        label: 'Cultura y Entretenimiento',
        href: '/visitar/cultura',
        children: [
          { label: 'Atractivos Culturales', href: '/visitar/cultura/atractivos-culturales' },
          { label: 'Esparcimiento', href: '/visitar/cultura/esparcimiento' },
          { label: 'Artesanos', href: '/visitar/cultura/artesanos' },
          { label: 'Camino del Productor', href: '/visitar/cultura/camino-del-productor' },
        ],
      },
      {
        label: 'Paseos y lugares de interés',
        href: '/visitar/paseos',
        children: [
          { label: 'Complejo La Estancia', href: '/visitar/paseos/complejo-la-estancia' },
          { label: 'Plazoleta del Tercer Milenio', href: '/visitar/paseos/plazoleta-del-tercer-milenio' },
          { label: 'Monumento a la Madre', href: '/visitar/paseos/monumento-a-la-madre' },
          { label: 'Monumento a Güemes', href: '/visitar/paseos/monumento-a-guemes' },
          { label: 'Mirador del Valle', href: '/visitar/paseos/mirador-del-valle' },
          { label: 'Paseo del Remanso', href: '/visitar/paseos/paseo-del-remanso' },
          { label: 'Paseo Las Higueras', href: '/visitar/paseos/paseo-las-higueras' },
          { label: 'Paseo Libertad', href: '/visitar/paseos/paseo-libertad' },
          { label: 'Paseo de la Historia', href: '/visitar/paseos/paseo-de-la-historia' },
          { label: 'Chau Sostenido', href: '/visitar/paseos/chau-sostenido' },
        ],
      },
    ],
  },
]
