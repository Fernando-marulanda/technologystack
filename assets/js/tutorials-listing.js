/**
 * tutorials-listing.js
 * Renderiza la pagina de listado de tutoriales.
 */

import { renderPagination, getSavedPage } from './pagination.js';

export async function renderTutorialsPage() {
  const container = document.getElementById('tutorials-list');
  const searchInput = document.getElementById('tutorials-search');
  const categorySelect = document.getElementById('tutorials-category-filter');
  const difficultySelect = document.getElementById('tutorials-difficulty-filter');
  const sortSelect = document.getElementById('tutorials-sort');
  const resultsCount = document.getElementById('tutorials-results-count');
  const paginationContainer = document.getElementById('tutorials-pagination');

  if (!container || !searchInput || !categorySelect || !difficultySelect || !resultsCount || !paginationContainer) return;

  const tutorials = await fetch('/data/tutorials.json').then(r => r.json());
  const categories = [...new Set(tutorials.map(t => t.category).filter(Boolean))].sort();
  categorySelect.innerHTML = '<option value="all">Todas las categorias</option>' + categories.map(c => `<option value="${c}">${c}</option>`).join('');

  const state = { search: '', category: 'all', difficulty: 'all', sort: 'recent', page: getSavedPage('tutorials-page') };
  const pageSize = 12;

  const difficultyColors = {
    'Basico': 'background-color: rgba(34, 197, 94, 0.1); color: var(--color-secondary); border-color: rgba(34, 197, 94, 0.2);',
    'Intermedio': 'background-color: rgba(59, 130, 246, 0.1); color: var(--color-primary); border-color: rgba(59, 130, 246, 0.2);',
    'Avanzado': 'background-color: rgba(239, 68, 68, 0.1); color: var(--color-error); border-color: rgba(239, 68, 68, 0.2);'
  };

  const render = () => {
    let filtered = tutorials.filter(t => {
      const matchCategory = state.category === 'all' || t.category === state.category;
      const matchDifficulty = state.difficulty === 'all' || t.difficulty === state.difficulty;
      const haystack = `${t.title} ${t.description} ${t.category} ${t.difficulty}`.toLowerCase();
      const matchSearch = !state.search || haystack.includes(state.search);
      return matchCategory && matchDifficulty && matchSearch;
    });

    if (state.sort === 'recent') filtered.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    else if (state.sort === 'popular') filtered.sort((a, b) => (b.views || 0) - (a.views || 0));
    else if (state.sort === 'alpha') filtered.sort((a, b) => a.title.localeCompare(b.title));

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const currentPage = Math.min(state.page, totalPages);
    state.page = currentPage;
    const start = (currentPage - 1) * pageSize;
    const visible = filtered.slice(start, start + pageSize);

    resultsCount.textContent = `${visible.length} tutoriales mostrados de ${filtered.length}`;

    if (!visible.length) {
      container.innerHTML = '<div class="text-muted">No se encontraron tutoriales con esos filtros.</div>';
      paginationContainer.innerHTML = '';
      return;
    }

    container.innerHTML = visible.map(t => `
      <a href="/tutorials/${t.slug || t.id}/" class="card tool-card" style="text-decoration:none; color:inherit; display:block;">
        <div class="card-body">
          <div class="flex items-center gap-3 mb-2">
            <span class="badge" style="${difficultyColors[t.difficulty] || ''}">${t.difficulty}</span>
            <span class="badge">${t.readTime}</span>
          </div>
          <h3 class="tool-title">${t.title}</h3>
          <p class="tool-desc">${t.description}</p>
          <div class="flex items-center gap-2 mt-2">
            <span class="badge">${t.category}</span>
            <span style="font-size:var(--font-size-xs);color:var(--color-text-muted);">${t.date}</span>
          </div>
        </div>
      </a>
    `).join('');

    renderPagination(paginationContainer, {
      currentPage,
      totalPages,
      storageKey: 'tutorials-page',
      onPageChange: (page) => { state.page = page; render(); }
    });
  };

  searchInput.addEventListener('input', e => { state.search = e.target.value.trim().toLowerCase(); state.page = 1; render(); });
  categorySelect.addEventListener('change', e => { state.category = e.target.value; state.page = 1; render(); });
  difficultySelect.addEventListener('change', e => { state.difficulty = e.target.value; state.page = 1; render(); });
  sortSelect.addEventListener('change', e => { state.sort = e.target.value; state.page = 1; render(); });
  render();
}
