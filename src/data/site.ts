import PAGES from './pages.json';

export const SITE = 'https://smallbusinessloyalty.com';
export const DOMINIO = 'smallbusinessloyalty.com';
export const NOMBRE = "The Shopkeeper's Almanac";
export const EMAIL = 'hello@smallbusinessloyalty.com';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: slug de la página («home» para «/»).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '') || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=smallbusinessloyalty.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const page = (path: string) => {
  const p = PAGES.find((x) => x.path === path);
  if (!p) throw new Error('no page ' + path);
  return p;
};

export const NAV = [
  { href: '/small-business-marketing-calendar/', label: 'Month page' },
  { href: '/bookkeeping-for-small-business/', label: 'Ledger' },
  { href: '/small-business-operations-checklist/', label: 'Workshop' },
  { href: '/customer-retention-strategies/', label: 'Regulars' },
];

// The five departments of the almanac, in reading order.
export const DEPTS = [
  { href: '/small-business-marketing-calendar/', k: 'The month page', t: 'Small business marketing calendar', d: 'Pick a month and your trade. Get four weeks, three jobs a week, with dates. Print it and pin it by the register.' },
  { href: '/bookkeeping-for-small-business/', k: 'The ledger', t: 'Bookkeeping for small business', d: 'What to record, how to match your books to the bank, and the three reports worth reading every month.' },
  { href: '/small-business-operations-checklist/', k: 'The workshop', t: 'Small business operations checklist', d: 'Daily, weekly, monthly, quarterly and yearly jobs that keep the doors open and the shelves right.' },
  { href: '/customer-retention-strategies/', k: 'December', t: 'Keep your regulars', d: 'Nine customer retention strategies for the people who already buy from you.' },
  { href: '/loyalty-program-for-small-business/', k: 'The counter', t: 'Loyalty program for small business', d: 'Pick a type, set a reward you can afford, launch it at the counter and check if it works.' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: EMAIL,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'en-US',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
