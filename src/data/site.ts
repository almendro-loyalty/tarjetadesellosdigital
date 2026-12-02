export const SITE = 'https://tarjetadesellosdigital.com';
export const NOMBRE = 'Navaja & Esmalte';
export const DOMINIO = 'tarjetadesellosdigital.com';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: slug de la página («home» para «/»; en rutas anidadas, el último tramo).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '').split('/').pop() || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=tarjetadesellosdigital.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/nombres-para-barberia/', label: 'Nombres' },
  { href: '/cuanto-cobrar/', label: 'Cuánto cobrar' },
  { href: '/cada-cuanto-vuelve/', label: 'Clientes' },
  { href: '/negocio-de-unas/', label: 'Uñas' },
];

export const HERRAMIENTAS = [
  { href: '/nombres-para-barberia/', t: 'Nombres para barbería', d: 'Elige un estilo, escribe tu nombre o tu barrio y te damos 12 ideas.' },
  { href: '/nombres-para-salon-de-unas/', t: 'Nombres para salón de uñas', d: '12 ideas de nombre para tu salón o tu mesa de uñas, en el estilo que quieras.' },
  { href: '/cuanto-cobrar/', t: 'Cuánto cobrar', d: 'Calcula el precio de cada servicio desde tu material, tu tiempo y lo que quieres ganar.' },
  { href: '/cada-cuanto-vuelve/', t: 'Cada cuánto vuelve', d: 'Pon cada cuántos días vuelve tu cliente y te sugerimos sellos, premio y cuándo escribirle.' },
];

export const GUIAS = [
  { href: '/negocio-de-unas/', t: 'Cómo empezar y crecer tu negocio de uñas', d: 'De la mesa en casa al salón con agenda llena, paso a paso.' },
  { href: '/fotos-para-redes/', t: 'Fotos de tu trabajo con el celular', d: 'Luz, fondo, ángulos y el antes y después que sí se guarda.' },
  { href: '/agenda-y-citas/', t: 'Agenda, recordatorios y citas que no llegan', d: 'Cómo ordenar tu agenda y bajar las citas perdidas sin pelear con nadie.' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path}`,
  })),
});

export const howToLd = (name: string, path: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  url: `${SITE}${path}`,
  inLanguage: 'es',
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
