export const SITE = {
  name: 'Felix Walker',
  email: 'felixwalker345@gmail.com',
  photo: '/felix-walker.jpg',
  description:
    'Felix Walker is a Scottish biologist, writer, and musician based in Edinburgh. He studies biochemistry at the University of Glasgow, pipes with the Royal Edinburgh Military Tattoo, and is a native Gàidhlig speaker.',
};

export const cvRequest = `mailto:${SITE.email}?subject=${encodeURIComponent('CV request')}`;

// CV request form. With a Web3Forms access key here, requests are emailed straight to SITE.email from the form.
// Without one, the form opens the visitor's email app with the request written out instead.
// Get a key at https://web3forms.com by entering SITE.email; the key is safe to publish.
export const CV_FORM_KEY = '7c8c1a06-583b-46af-996d-75ee15e73dc3';

// Buy me a coffee, at the bottom of the About page. The section stays hidden until url is set.
// Monzo: url is your monzo.me link (https://monzo.me/yourname); each amount button opens it with the amount filled in.
// Stripe: url is a Payment Link set to "customers choose what to pay"; the page then shows a single button.
export const COFFEE = {
  provider: 'monzo' as 'monzo' | 'stripe',
  url: 'https://monzo.me/felixwalker4',
  amounts: [3, 5, 10],
};

export const LINKS = {
  github: 'https://github.com/felixwalker345',
  linkedin: 'https://www.linkedin.com/in/felixwalker/',
  biome: 'https://thebiome.cc',
  biomeDives: 'https://thebiome.cc/dive',
  biomeBio: 'https://thebiome.cc/bio',
  toCallUsHome: 'https://thebiome.cc/writing/to-call-us-home',
  ceolmhor: 'https://ceolmhor.scot',
  ceolmhorTuition: 'https://ceolmhor.scot/tuition.html',
  ceolmhorPerformance: 'https://ceolmhor.scot/performance.html',
  ceolmhorCompositions: 'https://ceolmhor.scot/compositions.html',
  ceolmhorEnquire: 'https://ceolmhor.scot/contact.html',
  ceolmhorGallery: 'https://ceolmhor.scot/gallery.html',
  ceolmhorFaq: 'https://ceolmhor.scot/faq.html',
  benchwork: 'https://benchwork.agency',
  syrinx: 'https://github.com/felixwalker345/syrinx',
  syrinxOsf: 'https://doi.org/10.17605/OSF.IO/QFSNM',
  lorg: 'https://github.com/felixwalker345/lorg',
  ariadne: 'https://github.com/felixwalker345/ariadne',
  latch: 'https://github.com/felixwalker345/latch',
  openceb: 'https://github.com/felixwalker345/openCEB',
  somaticGermline: 'https://github.com/felixwalker345/somatic-germline-oncology',
  rosalind: 'https://github.com/felixwalker345/rosalind-portfolio',
  splice: 'https://github.com/felixwalker345/splice',
  splicePlay: 'https://felixwalker345.github.io/splice/',
  calderIsland: 'https://github.com/felixwalker345/calder-island',
  calderIslandPlay: 'https://felixwalker345.github.io/calder-island/',
  openTargets: 'https://www.opentargets.org',
  tattoo: 'https://www.edintattoo.co.uk',
  glasgow: 'https://www.gla.ac.uk',
  igem: 'https://igem.org',
  filmg: 'https://www.filmg.co.uk',
  xenoCanto: 'https://xeno-canto.org',
  scotsmanAssembly: 'https://www.scotsman.com/news/kirks-safeguarding-plan-provokes-tax-collector-row-1416995',
  gillespiesBlog2019: 'http://htjghs.blogspot.com/2019/11/',
  tattooCarnyx: 'https://www.edintattoo.co.uk/news/the-ancient-carnyx-calls',
  heraldCarnyx: 'https://www.heraldscotland.com/news/26145614.celtic-horn-sounds-across-edinburgh-calton-hill/',
};

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/research', label: 'Research' },
  { href: '/writing', label: 'Writing' },
  { href: '/music', label: 'Music' },
  { href: '/piping', label: 'Piping' },
  { href: '/gaidhlig', label: 'Gàidhlig' },
  { href: '/ventures', label: 'Ventures' },
  { href: '/elsewhere', label: 'Elsewhere' },
  { href: '/cv', label: 'CV' },
];
