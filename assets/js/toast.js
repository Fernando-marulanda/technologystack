/**
 * toast.js
 * Componente reutilizable de notificaciones Toast.
 * Uso: showToast('Mensaje', 'success') | showToast('Error', 'error')
 */

let toastContainer = null;

function ensureContainer() {
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastContainer);
  }
  return toastContainer;
}

const TOAST_STYLES = {
  success: { icon: '<polyline points="20 6 9 17 4 12"/>', color: 'var(--color-success)' },
  error: { icon: '<circle cx="12" cy="12" r="10"/><line x1="15" x2="9" y1="9" y2="15"/><line x1="9" x2="15" y1="9" y2="15"/>', color: 'var(--color-error)' },
  info: { icon: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/>', color: 'var(--color-primary)' },
  warning: { icon: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/>', color: 'var(--color-warning)' }
};

export function showToast(message, type = 'info', duration = 3000) {
  const container = ensureContainer();
  const config = TOAST_STYLES[type] || TOAST_STYLES.info;

  const toast = document.createElement('div');
  toast.className = 'ts-toast';
  toast.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="${config.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18">${config.icon}</svg>
    <span class="ts-toast-message">${message}</span>
    <button class="ts-toast-close" aria-label="Cerrar">&times;</button>
  `;

  toast.querySelector('.ts-toast-close').addEventListener('click', () => removeToast(toast));
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('ts-toast-visible'));

  if (duration > 0) {
    setTimeout(() => removeToast(toast), duration);
  }

  return toast;
}

function removeToast(toast) {
  if (!toast || !toast.parentNode) return;
  toast.classList.remove('ts-toast-visible');
  toast.classList.add('ts-toast-hiding');
  setTimeout(() => toast.remove(), 300);
}

window.showToast = showToast;
