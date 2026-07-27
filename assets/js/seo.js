/**
 * seo.js
 * Actualiza meta tags dinamicamente al navegar entre paginas internas.
 * Actualiza title, description, canonical, OG y Twitter cards.
 */
const SITE = 'https://technologystacks.netlify.app';
const DEFAULT = {
  title: 'Technology Stack - Herramientas Gratuitas para Desarrolladores',
  description: 'La mejor plataforma de herramientas gratuitas, cheatsheets y utilidades para desarrolladores, DevOps y ciberseguridad.',
  path: '/'
};

function setMeta(name, content, property = false) {
  const attr = property ? 'property' : 'name';
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function updateSEO(data) {
  const page = { ...DEFAULT, ...data };

  document.title = page.title;
  setMeta('description', page.description);
  setMeta('twitter:title', page.title);
  setMeta('twitter:description', page.description);
  setMeta('og:title', page.title);
  setMeta('og:description', page.description);
  setMeta('og:url', SITE + page.path, true);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', SITE + page.path);
}
