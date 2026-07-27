/**
 * router.js
 * Enrutador del lado del cliente (SPA) Vanilla JS.
 * Soporta: tools, cheatsheets, tutorials, glossary, comparisons, playgrounds.
 */

import { JSONLoader } from './json-loader.js';
import { updateSEO } from './seo.js';

const SITE = 'https://technologystacks.netlify.app';
const DEFAULT_SEO = {
  title: 'Technology Stack - Herramientas Gratuitas para Desarrolladores',
  description: 'La mejor plataforma de herramientas gratuitas, cheatsheets y utilidades para desarrolladores, DevOps y ciberseguridad.',
  path: '/'
};

const LISTING_ROUTES = ['/tools/', '/tutorials/', '/glossary/', '/comparisons/', '/playgrounds/', '/cheatsheets/'];

export class Router {
  constructor(mainSelector = 'main') {
    this.mainElement = document.querySelector(mainSelector);
    this.cache = new Map();
    this.init();
    this.loadRoute(window.location.pathname + window.location.search, false).catch((error) => {
      console.error('Error cargando la ruta inicial:', error);
    });
  }

  init() {
    document.body.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (!link) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;
      if (link.getAttribute('href').startsWith('#')) return;

      const url = new URL(link.href);
      if (url.origin !== window.location.origin) return;

      if (LISTING_ROUTES.includes(url.pathname) || LISTING_ROUTES.includes(url.pathname + '/')) {
        return;
      }

      e.preventDefault();
      this.navigate(url.pathname + url.search);
    });

    window.addEventListener('popstate', () => {
      this.loadRoute(window.location.pathname + window.location.search, false);
    });
  }

  async navigate(path) {
    if (path === window.location.pathname) return;
    window.history.pushState({}, '', path);
    await this.loadRoute(path, true);
  }

  isListingRoute(path) {
    const clean = path.replace(/\/$/, '');
    return LISTING_ROUTES.some(r => clean === r.replace(/\/$/, ''));
  }

  extractSEODoc(doc, fallbackPath) {
    const titleNode = doc.querySelector('title');
    const descNode = doc.querySelector('meta[name="description"]');
    updateSEO({
      title: titleNode ? titleNode.textContent : DEFAULT_SEO.title,
      description: descNode ? descNode.getAttribute('content') : DEFAULT_SEO.description,
      path: fallbackPath
    });
  }

  async loadRoute(path, isNewNavigation) {
    const cleanPath = path.split('?')[0];

    if (this.isListingRoute(cleanPath)) {
      return this.loadListingPage(cleanPath);
    }

    const isTutorialPage = /^\/tutorials\/[^/]+\/?$/.test(cleanPath);
    const isGlossaryPage = /^\/glossary\/[^/]+\/?$/.test(cleanPath);

    this.mainElement.style.opacity = '0.5';
    this.mainElement.style.pointerEvents = 'none';

    try {
      let htmlContent;

      if (this.cache.has(path)) {
        htmlContent = this.cache.get(path);
      } else if (isTutorialPage) {
        const templateResponse = await fetch('/tutorials/_template.html');
        if (!templateResponse.ok) throw new Error('Template not found');
        const rawHtml = await templateResponse.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(rawHtml, 'text/html');
        const mainNode = doc.querySelector('main');
        htmlContent = mainNode ? mainNode.innerHTML : '<div id="tutorial-content"></div>';
      } else if (isGlossaryPage) {
        const templateResponse = await fetch('/glossary/_template.html');
        if (!templateResponse.ok) throw new Error('Template not found');
        const rawHtml = await templateResponse.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(rawHtml, 'text/html');
        const mainNode = doc.querySelector('main');
        htmlContent = mainNode ? mainNode.innerHTML : '<div id="glossary-content"></div>';
      } else {
        const fetchUrl = path.endsWith('/') ? `${path}index.html` : `${path}/index.html`;
        const response = await fetch(fetchUrl);

        if (!response.ok) {
          const fallbackUrl = path.endsWith('/') ? `${path}index.html` : path;
          const fallback = await fetch(fallbackUrl);
          if (!fallback.ok) throw new Error('Route not found');
          const rawHtml = await fallback.text();
          const parser = new DOMParser();
          const doc = parser.parseFromString(rawHtml, 'text/html');
          const mainNode = doc.querySelector('main');
          htmlContent = mainNode ? mainNode.innerHTML : rawHtml;
          this.extractSEODoc(doc, cleanPath);
        } else {
          const rawHtml = await response.text();
          const parser = new DOMParser();
          const doc = parser.parseFromString(rawHtml, 'text/html');
          const mainNode = doc.querySelector('main');
          htmlContent = mainNode ? mainNode.innerHTML : rawHtml;
          this.extractSEODoc(doc, cleanPath);
        }
      }

      this.cache.set(path, htmlContent);
      this.mainElement.innerHTML = htmlContent;

      // Dynamic JS execution per route type
      if (cleanPath.startsWith('/tools/') && !this.isListingRoute(cleanPath)) {
        await this.loadToolModule(cleanPath);
      } else if (cleanPath.startsWith('/cheatsheets/')) {
        await this.loadDynamicModule('/assets/js/cheatsheet-loader.js');
      } else if (isTutorialPage) {
        await this.loadDynamicModule('/assets/js/tutorial-loader.js');
      } else if (cleanPath.startsWith('/tutorials/')) {
        await this.loadDynamicModule('/assets/js/tutorial-loader.js');
      } else if (cleanPath.startsWith('/glossary/')) {
        await this.loadDynamicModule('/assets/js/glossary-loader.js');
      } else if (cleanPath.startsWith('/comparisons/')) {
        await this.loadDynamicModule('/assets/js/comparison-loader.js');
      } else if (cleanPath.startsWith('/playgrounds/')) {
        await this.loadDynamicModule('/assets/js/playground-loader.js');
      } else if (cleanPath === '/' || cleanPath === '') {
        window.dispatchEvent(new CustomEvent('renderHome'));
      }

      window.dispatchEvent(new CustomEvent('routeLoaded', { detail: { path: cleanPath } }));

    } catch (error) {
      console.error('Error cargando ruta:', error);
      this.mainElement.innerHTML = `
        <div class="container text-center mt-12">
          <h2>Error 404</h2>
          <p>La pagina que buscas no existe o no se pudo cargar.</p>
        </div>
      `;
    } finally {
      this.mainElement.style.opacity = '1';
      this.mainElement.style.pointerEvents = 'auto';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  async loadListingPage(path) {
    const listingMap = {
      '/tools': { file: '/tools/index.html', title: 'Herramientas - Technology Stack', postRender: async () => {
        const c = document.getElementById('tools-list');
        if (c) await JSONLoader.renderToolCards('tools-list', null, { enableControls: true, pageSize: 12 });
      }},
      '/tutorials': { file: '/tutorials/index.html', title: 'Tutoriales - Technology Stack', postRender: async () => {
        const { renderTutorialsPage } = await import('/assets/js/tutorials-listing.js');
        await renderTutorialsPage();
      }},
      '/glossary': { file: '/glossary/index.html', title: 'Glosario Tecnico - Technology Stack', postRender: async () => {
        const el = document.getElementById('glossary-list');
        if (el) { const { renderGlossaryPage } = await import('/assets/js/glossary-listing.js'); await renderGlossaryPage(); }
      }},
      '/comparisons': { file: '/comparisons/index.html', title: 'Comparativas - Technology Stack', postRender: async () => {
        const el = document.getElementById('comparisons-list');
        if (el) { const { renderComparisonsPage } = await import('/assets/js/comparisons-listing.js'); await renderComparisonsPage(); }
      }},
      '/playgrounds': { file: '/playgrounds/index.html', title: 'Playgrounds - Technology Stack', postRender: async () => {
        const el = document.getElementById('playgrounds-grid');
        if (el) { const { renderPlaygroundsPage } = await import('/assets/js/playgrounds-listing.js'); await renderPlaygroundsPage(); }
      }},
      '/cheatsheets': { file: '/cheatsheets/index.html', title: 'Cheat Sheets - Technology Stack', postRender: async () => {
        const { renderCheatsheetsPage } = await import('/assets/js/cheatsheets-listing.js');
        await renderCheatsheetsPage();
      }}
    };

    const clean = path.replace(/\/$/, '');
    const config = listingMap[clean];
    if (!config) return;

    try {
      const response = await fetch(config.file);
      if (!response.ok) throw new Error('Listing not found');
      const rawHtml = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(rawHtml, 'text/html');
      const mainNode = doc.querySelector('main');
      this.mainElement.innerHTML = mainNode ? mainNode.innerHTML : rawHtml;
      this.extractSEODoc(doc, clean);
      document.title = config.title;
      if (config.postRender) await config.postRender();
    } catch (error) {
      console.error(`Error cargando listing ${clean}:`, error);
    }
  }

  async loadToolModule(path) {
    const toolName = path.split('/')[2];
    try {
      const module = await import(`/assets/js/tools/${toolName}.js`);
      if (module && typeof module.init === 'function') module.init();
    } catch (modErr) {
      console.warn(`No se encontro modulo JS para herramienta: ${toolName}`, modErr);
    }
  }

  async loadDynamicModule(modulePath) {
    try {
      const module = await import(modulePath);
      if (module && typeof module.init === 'function') module.init();
    } catch (modErr) {
      console.error(`Error cargando modulo: ${modulePath}`, modErr);
    }
  }
}
