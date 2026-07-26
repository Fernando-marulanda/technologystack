/**
 * main.js
 * Entry point principal de la aplicación.
 * Conecta los módulos Vanilla JS (Router, Theme, Sidebar, Utils, Toast).
 */

import { initTheme, toggleTheme } from './theme.js';
import { initSidebar } from './sidebar.js';
import { renderSidebar } from './sidebar-component.js';
import { Router } from './router.js';
import { initSearch } from './search.js';
import { JSONLoader } from './json-loader.js';
import { renderHomeSections } from './cards.js';
import { showToast } from './toast.js';
import { initScrollProgress, initBackToTop, initLazySections } from './utils.js';

document.addEventListener('DOMContentLoaded', () => {

  initTheme();

  const sidebarEl = document.getElementById('app-sidebar');
  if (sidebarEl) {
    renderSidebar(sidebarEl, { showCategories: true, showCheatsheets: true });
  }

  initSidebar();
  initSearch();
  initScrollProgress();
  initBackToTop();

  const appRouter = new Router('main');

  window.addEventListener('renderHome', () => {
    renderHomeSections().then(() => {
      initLazySections();
    });
  });

  if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
    window.dispatchEvent(new CustomEvent('renderHome'));
  }

  const themeBtn = document.getElementById('btn-toggle-theme');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const newTheme = toggleTheme();
      console.log('Tema cambiado a:', newTheme);
    });
  }

  const menuBtn = document.getElementById('btn-toggle-menu');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      if (typeof window.toggleSidebar === 'function') {
        window.toggleSidebar();
      }
    });
  }

  const newsletterBtn = document.getElementById('newsletter-btn');
  if (newsletterBtn) {
    newsletterBtn.addEventListener('click', () => {
      const email = document.getElementById('newsletter-email');
      if (email && email.value && email.value.includes('@')) {
        showToast('Suscripción registrada correctamente', 'success');
        email.value = '';
      } else {
        showToast('Ingresa un email válido', 'warning');
      }
    });
  }
});
