/**
 * comparisons-listing.js
 * Renderiza la pagina de listado de comparativas con filtros y paginacion.
 */

import { renderPagination, getSavedPage } from './pagination.js';

export async function renderComparisonsPage() {
  const container = document.getElementById('comparisons-list');
  const searchInput = document.getElementById('comparisons-search');
  const categorySelect = document.getElementById('comparisons-category-filter');
  const resultsCount = document.getElementById('comparisons-results-count');
  const paginationContainer = document.getElementById('comparisons-pagination');

  if (!container || !searchInput || !categorySelect || !resultsCount) return;

  const comparisons = await fetch('/data/comparisons.json').then(r => r.json());
  const categories = [...new Set(comparisons.map(c => c.category).filter(Boolean))].sort();
  categorySelect.innerHTML = '<option value="all">Todas las categorias</option>' + categories.map(c => `<option value="${c}">${c}</option>`).join('');

  const state = { search: '', category: 'all', page: getSavedPage('comparisons-page') };
  const pageSize = 12;

  const render = () => {
    let filtered = comparisons.filter(c => {
      const matchCategory = state.category === 'all' || c.category === state.category;
      const haystack = `${c.title} ${c.summary || ''} ${c.description || ''} ${c.category}`.toLowerCase();
      const matchSearch = !state.search || haystack.includes(state.search);
      return matchCategory && matchSearch;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const currentPage = Math.min(state.page, totalPages);
    state.page = currentPage;
    const start = (currentPage - 1) * pageSize;
    const visible = filtered.slice(start, start + pageSize);

    resultsCount.textContent = `${filtered.length} comparativas encontradas`;

    if (!filtered.length) {
      container.innerHTML = '<div class="text-muted">No se encontraron comparativas con esos filtros.</div>';
      if (paginationContainer) paginationContainer.innerHTML = '';
      return;
    }

    container.innerHTML = visible.map(c => `
      <a href="/comparisons/${c.id || c.slug || c.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/" class="card tool-card" style="text-decoration:none; color:inherit; display:block;">
        <div class="card-body">
          <h3 class="tool-title" style="font-size:var(--font-size-lg);">${c.title}</h3>
          <p class="tool-desc">${c.summary || c.description || ''}</p>
          <div class="flex gap-2 mt-2">
            ${c.category ? `<span class="badge" style="background-color:rgba(59,130,246,0.1);color:var(--color-primary);border-color:rgba(59,130,246,0.2);">${c.category}</span>` : ''}
            ${c.tags ? c.tags.slice(0, 3).map(t => `<span class="badge">${t}</span>`).join('') : ''}
          </div>
        </div>
      </a>
    `).join('');

    renderPagination(paginationContainer, {
      currentPage,
      totalPages,
      storageKey: 'comparisons-page',
      onPageChange: (page) => { state.page = page; render(); }
    });
  };

  searchInput.addEventListener('input', e => { state.search = e.target.value.trim().toLowerCase(); state.page = 1; render(); });
  categorySelect.addEventListener('change', e => { state.category = e.target.value; state.page = 1; render(); });
  render();
}
