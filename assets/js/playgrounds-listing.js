/**
 * playgrounds-listing.js
 * Renderiza la pagina de listado de playgrounds con paginacion.
 */

import { renderPagination, getSavedPage } from './pagination.js';

export async function renderPlaygroundsPage() {
  const container = document.getElementById('playgrounds-grid');
  const paginationContainer = document.getElementById('playgrounds-pagination');
  if (!container) return;

  const allPlaygrounds = await fetch('/data/playgrounds.json').then(r => r.json());
  const state = { page: getSavedPage('playgrounds-page') };
  const pageSize = 12;

  const render = () => {
    const totalPages = Math.max(1, Math.ceil(allPlaygrounds.length / pageSize));
    const currentPage = Math.min(state.page, totalPages);
    state.page = currentPage;
    const start = (currentPage - 1) * pageSize;
    const visible = allPlaygrounds.slice(start, start + pageSize);

    container.innerHTML = visible.map(p => `
      <a href="/playgrounds/${p.slug || p.id}/" class="card tool-card" style="text-decoration:none; color:inherit; display:block;">
        <div class="card-body">
          <div class="tool-icon-wrapper">${p.icon || ''}</div>
          <h3 class="tool-title">${p.title}</h3>
          <p class="tool-desc">${p.description}</p>
          <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${p.category || 'Playground'}</span>
        </div>
      </a>
    `).join('');

    renderPagination(paginationContainer, {
      currentPage,
      totalPages,
      storageKey: 'playgrounds-page',
      onPageChange: (page) => { state.page = page; render(); }
    });
  };

  render();
}
