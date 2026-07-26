/**
 * cheatsheets-listing.js
 * Renders the cheatsheets listing page with category filtering, search and pagination.
 */

import { renderPagination, getSavedPage } from './pagination.js';

const CATEGORY_FILES = [
  '/data/cheatsheets/linux.json',
  '/data/cheatsheets/git.json',
  '/data/cheatsheets/docker.json',
  '/data/cheatsheets/sql.json',
  '/data/cheatsheets/html.json',
  '/data/cheatsheets/css.json',
  '/data/cheatsheets/javascript.json',
  '/data/cheatsheets/python.json',
  '/data/cheatsheets/bash.json',
  '/data/cheatsheets/security.json',
  '/data/cheatsheets/pentesting.json',
  '/data/cheatsheets/devops.json'
];

export async function renderCheatsheetsPage() {
  const container = document.getElementById('cheatsheets-grid');
  const searchInput = document.getElementById('cheatsheets-search');
  const resultsCount = document.getElementById('cheatsheets-results-count');
  const filtersContainer = document.getElementById('cheatsheets-filters');
  const paginationContainer = document.getElementById('cheatsheets-pagination');

  if (!container) return;

  const allData = {};

  try {
    const legacy = await fetch('/data/cheatsheets.json').then(r => r.json());
    Object.assign(allData, legacy);
  } catch {}

  await Promise.all(CATEGORY_FILES.map(async f => {
    try {
      const d = await fetch(f).then(r => r.json());
      Object.assign(allData, d);
    } catch {}
  }));

  const entries = Object.entries(allData);
  const categories = [...new Set(entries.map(([, s]) => s.category || 'Otros'))].sort();
  let activeCategory = '';
  let currentPage = getSavedPage('cheatsheets-page');
  const pageSize = 12;

  if (filtersContainer) {
    filtersContainer.innerHTML = `<button class="btn btn-sm btn-primary category-filter active" data-cat="">Todos (${entries.length})</button>` +
      categories.map(c => {
        const count = entries.filter(([, s]) => (s.category || 'Otros') === c).length;
        return `<button class="btn btn-sm btn-outline category-filter" data-cat="${c}">${c} (${count})</button>`;
      }).join('');

    filtersContainer.addEventListener('click', e => {
      const btn = e.target.closest('.category-filter');
      if (!btn) return;
      filtersContainer.querySelectorAll('.category-filter').forEach(b => { b.classList.remove('active','btn-primary'); b.classList.add('btn-outline'); });
      btn.classList.add('active','btn-primary');
      btn.classList.remove('btn-outline');
      activeCategory = btn.dataset.cat;
      currentPage = 1;
      render(searchInput ? searchInput.value.trim().toLowerCase() : '');
    });
  }

  function render(filter = '') {
    let filtered = entries;
    if (activeCategory) filtered = filtered.filter(([, s]) => (s.category || 'Otros') === activeCategory);
    if (filter) filtered = filtered.filter(([id, s]) => `${s.title} ${s.description} ${s.category || ''} ${id}`.toLowerCase().includes(filter));

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    currentPage = Math.min(currentPage, totalPages);
    const start = (currentPage - 1) * pageSize;
    const visible = filtered.slice(start, start + pageSize);

    resultsCount.textContent = `${filtered.length} cheatsheets encontradas`;

    if (!filtered.length) {
      container.innerHTML = '<div class="text-muted">No se encontraron cheatsheets.</div>';
      if (paginationContainer) paginationContainer.innerHTML = '';
      return;
    }

    container.innerHTML = visible.map(([id, s]) => `
      <a href="/cheatsheets/${id}/" class="card tool-card" style="text-decoration:none; color:inherit; display:block;">
        <div class="card-body">
          <div class="tool-icon-wrapper">${s.icon || ''}</div>
          <h3 class="tool-title">${s.title}</h3>
          <p class="tool-desc">${s.description}</p>
          <span class="badge badge-primary">${s.category || 'Cheat Sheet'}</span>
        </div>
      </a>
    `).join('');

    renderPagination(paginationContainer, {
      currentPage,
      totalPages,
      storageKey: 'cheatsheets-page',
      onPageChange: (page) => { currentPage = page; render(filter); }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', e => { currentPage = 1; render(e.target.value.trim().toLowerCase()); });
  }
  render();
}
