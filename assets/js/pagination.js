/**
 * pagination.js
 * Componente reutilizable de paginacion con flechas, compresion y localStorage.
 *
 * Uso:
 *   import { renderPagination, getSavedPage } from '/assets/js/pagination.js';
 *   renderPagination(container, { currentPage, totalPages, storageKey, onPageChange });
 *   const page = getSavedPage('tools-page');
 */

const LEFT_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>';
const RIGHT_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>';
const BTN_STYLE = 'min-width: 42px;';

export function getSavedPage(storageKey) {
  return Number(localStorage.getItem(storageKey)) || 1;
}

export function renderPagination(container, { currentPage, totalPages, storageKey, onPageChange }) {
  if (!container) return;
  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  if (storageKey) {
    localStorage.setItem(storageKey, currentPage);
  }

  const pages = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push('...');
    const rangeStart = Math.max(2, currentPage - 1);
    const rangeEnd = Math.min(totalPages - 1, currentPage + 1);
    for (let i = rangeStart; i <= rangeEnd; i++) pages.push(i);
    if (currentPage < totalPages - 2) pages.push('...');
    pages.push(totalPages);
  }

  const indicator = `<div style="width:100%;text-align:center;margin-bottom:8px;font-size:var(--font-size-sm);color:var(--color-text-muted);">Pagina ${currentPage} de ${totalPages}</div>`;

  let buttons = `<button class="btn btn-outline" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled style="opacity:0.4;pointer-events:none;"' : ''} style="${BTN_STYLE}">${LEFT_SVG}</button>`;
  for (const p of pages) {
    if (p === '...') {
      buttons += `<span class="btn btn-outline" style="${BTN_STYLE};cursor:default;opacity:0.5;">...</span>`;
    } else {
      buttons += `<button class="btn btn-outline ${p === currentPage ? 'btn-primary' : ''}" data-page="${p}" style="${BTN_STYLE}">${p}</button>`;
    }
  }
  buttons += `<button class="btn btn-outline" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled style="opacity:0.4;pointer-events:none;"' : ''} style="${BTN_STYLE}">${RIGHT_SVG}</button>`;

  container.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;">${indicator}<div style="display:flex;gap:6px;align-items:center;">${buttons}</div></div>`;

  container.querySelectorAll('button[data-page]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const page = Number(btn.getAttribute('data-page'));
      if (page >= 1 && page <= totalPages) {
        onPageChange(page);
      }
    });
  });
}
