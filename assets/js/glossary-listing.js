/**
 * glossary-listing.js
 * Renderiza la pagina de listado del glosario con filtros y paginacion.
 */

import { renderPagination, getSavedPage } from './pagination.js';

export async function renderGlossaryPage() {
  const container = document.getElementById('glossary-list');
  const searchInput = document.getElementById('glossary-search');
  const categorySelect = document.getElementById('glossary-category-filter');
  const alphaContainer = document.getElementById('glossary-alpha-filter');
  const resultsCount = document.getElementById('glossary-results-count');
  const paginationContainer = document.getElementById('glossary-pagination');

  if (!container || !searchInput || !categorySelect || !alphaContainer || !resultsCount) return;

  const glossary = await fetch('/data/glossary.json').then(r => r.json());
  const categories = [...new Set(glossary.map(t => t.category).filter(Boolean))].sort();
  categorySelect.innerHTML = '<option value="all">Todas las categorias</option>' + categories.map(c => `<option value="${c}">${c}</option>`).join('');

  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  alphaContainer.innerHTML = letters.map(l => `<button class="btn btn-outline btn-sm glossary-alpha-btn" data-letter="${l}" style="min-width:36px;padding:4px 8px;font-size:12px;">${l}</button>`).join('') + `<button class="btn btn-outline btn-sm glossary-alpha-btn" data-letter="all" style="min-width:36px;padding:4px 8px;font-size:12px;">Todos</button>`;

  const state = { search: '', category: 'all', letter: 'all', page: getSavedPage('glossary-page') };
  const pageSize = 12;

  const render = () => {
    let filtered = glossary.filter(t => {
      const matchCategory = state.category === 'all' || t.category === state.category;
      const matchLetter = state.letter === 'all' || (t.term && t.term[0].toUpperCase() === state.letter);
      const haystack = `${t.term} ${t.full || ''} ${t.description} ${t.category}`.toLowerCase();
      const matchSearch = !state.search || haystack.includes(state.search);
      return matchCategory && matchLetter && matchSearch;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const currentPage = Math.min(state.page, totalPages);
    state.page = currentPage;
    const start = (currentPage - 1) * pageSize;
    const visible = filtered.slice(start, start + pageSize);

    resultsCount.textContent = `${filtered.length} terminos encontrados`;

    if (!filtered.length) {
      container.innerHTML = '<div class="text-muted">No se encontraron terminos con esos filtros.</div>';
      if (paginationContainer) paginationContainer.innerHTML = '';
      return;
    }

    container.innerHTML = visible.map(t => `
      <a href="/glossary/${(t.term || '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}/" class="card tool-card" style="text-decoration:none; color:inherit; display:block;">
        <div class="card-body">
          <h3 class="tool-title" style="font-size:var(--font-size-lg);">${t.term}</h3>
          ${t.full && t.full !== t.term ? `<p style="font-size:var(--font-size-xs);color:var(--color-primary);margin-bottom:var(--space-2);">${t.full}</p>` : ''}
          <p class="tool-desc">${t.description}</p>
          ${t.category ? `<span class="badge" style="background-color:rgba(59,130,246,0.1);color:var(--color-primary);border-color:rgba(59,130,246,0.2);">${t.category}</span>` : ''}
        </div>
      </a>
    `).join('');

    renderPagination(paginationContainer, {
      currentPage,
      totalPages,
      storageKey: 'glossary-page',
      onPageChange: (page) => { state.page = page; render(); }
    });
  };

  searchInput.addEventListener('input', e => { state.search = e.target.value.trim().toLowerCase(); state.page = 1; render(); });
  categorySelect.addEventListener('change', e => { state.category = e.target.value; state.page = 1; render(); });
  alphaContainer.addEventListener('click', e => {
    const btn = e.target.closest('.glossary-alpha-btn');
    if (!btn) return;
    alphaContainer.querySelectorAll('.glossary-alpha-btn').forEach(b => b.classList.remove('btn-primary'));
    btn.classList.add('btn-primary');
    state.letter = btn.dataset.letter;
    state.page = 1;
    render();
  });
  render();
}
