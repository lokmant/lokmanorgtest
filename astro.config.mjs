// @ts-check
import { defineConfig } from 'astro/config';

// While the site lives at the test address, every page sits under /lokmanorgtest/.
// At switchover to lokman.org: set site to 'https://www.lokman.org' and base to '/'.
const site = 'https://lokmant.github.io';
const base = '/lokmanorgtest';
const prefix = base === '/' ? '' : base;

// Lets the .md pages link to '/academic-work/' or '/docs/2026-cv.pdf' as they will
// on lokman.org, and quietly adds the test base path while it is needed.
function addBase() {
  const fix = (node) => {
    if (node.type === 'element') {
      for (const attr of ['href', 'src']) {
        const v = node.properties?.[attr];
        if (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') && !v.startsWith(prefix + '/')) {
          node.properties[attr] = prefix + v;
        }
      }
    }
    (node.children ?? []).forEach(fix);
  };
  return () => fix;
}

// Adds the test base path to each redirect's destination.
function withPrefix(map) {
  return Object.fromEntries(Object.entries(map).map(([from, to]) => [from, prefix + to]));
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  markdown: { rehypePlugins: [addBase()] },

  // Old addresses from the WordPress site, sent to where that content lives now,
  // so links to them elsewhere on the web keep working.
  redirects: withPrefix({
    '/about': '/',
    '/about/contact-me': '/',
    '/about/cv': '/docs/2026-cv.pdf',
    '/dissertation': '/research/dissertation/',
    '/academic-work': '/research/',
    '/academic-work/dissertation': '/research/dissertation/',
    '/academic-work/journal-articles': '/research/#journal-articles',
    '/academic-work/books': '/research/#books',
    '/academic-work/book-chapters': '/research/#book-chapters',
    '/academic-work/research-reports': '/research/#research-reports',
    '/academic-work/book-reviews': '/research/#book-reviews',
    '/academic-work/research-grants': '/research/#research-grants',
    '/academic-work/grants': '/research/#research-grants',
    '/select-essays-and-other-writings': '/writing/',
    '/select-essays-and-other-writings/essays': '/writing/',
    '/select-essays-and-other-writings/op-eds': '/writing/',
    '/select-essays-and-other-writings/home-away-from-home': '/writing/home-away-from-home/',
    '/essays': '/writing/',
    '/op-eds': '/writing/',
    '/home-away-from-home': '/writing/home-away-from-home/',
    '/multimedia-appearances': '/media/',
    '/multimedia-appearances/videos': '/media/#videos',
    '/multimedia-appearances/podcasts': '/media/#podcasts',
    '/multimedia-appearances/newspapers': '/media/#news-media',
    '/videos': '/media/#videos',
    '/podcasts': '/media/#podcasts',
    '/newspapers': '/media/#news-media',
    // addresses used by the August test pages
    '/essays-and-other-writings': '/writing/',
    '/media-appearances': '/media/',
  }),
});
