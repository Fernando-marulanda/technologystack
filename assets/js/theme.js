/**
 * theme.js
 * Gestor del modo Claro / Oscuro con persistencia.
 */
import { Storage } from './storage.js';

const THEME_KEY = 'technology_stack_theme';

export function initTheme() {
  // 1. Determinar el tema inicial (LocalStorage > System Preference > 'dark')
  let currentTheme = Storage.get(THEME_KEY);

  if (!currentTheme) {
    // Si no hay preferencia guardada, verificar el sistema
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    currentTheme = prefersLight ? 'light' : 'dark';
  }

  // 2. Aplicar el tema al DOM
  applyTheme(currentTheme);

  // 3. Listener para cambios en la preferencia del sistema (si el usuario no forzó uno)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!Storage.get(THEME_KEY)) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  return currentTheme;
}

export function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  const newTheme = current === 'dark' ? 'light' : 'dark';
  
  applyTheme(newTheme);
  Storage.set(THEME_KEY, newTheme);
  
  return newTheme;
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  
  // Opcional: Despachar un evento global por si algún componente (como un chart canvas)
  // necesita repintarse al cambiar el tema.
  window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
}
