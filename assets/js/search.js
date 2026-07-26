/**
 * search.js
 * Motor de búsqueda en tiempo real global.
 * Busca en: tools, cheatsheets, tutorials, glossary, comparisons, playgrounds.
 */

const TYPE_LABELS = {
  tool: 'Herramienta',
  cheatsheet: 'Cheat Sheet',
  tutorial: 'Tutorial',
  glossary: 'Glosario',
  comparison: 'Comparativa',
  playground: 'Playground'
};

const TYPE_COLORS = {
  tool: 'rgba(59, 130, 246, 0.15)',
  cheatsheet: 'rgba(245, 158, 11, 0.15)',
  tutorial: 'rgba(34, 197, 94, 0.15)',
  glossary: 'rgba(139, 92, 246, 0.15)',
  comparison: 'rgba(236, 72, 153, 0.15)',
  playground: 'rgba(6, 182, 212, 0.15)'
};

export function initSearch() {
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  const openTriggers = document.querySelectorAll('.search-input-fake, [data-action="open-search"]');

  let searchDatabase = null;
  let isLoadingDb = false;

  const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => { clearTimeout(timeout); func(...args); };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  };

  const loadDatabase = async () => {
    if (searchDatabase || isLoadingDb) return;
    isLoadingDb = true;
    try {
      const response = await fetch('/data/search-index.json');
      if (response.ok) {
        searchDatabase = await response.json();
      }
    } catch (error) {
      console.error('Error cargando search-index.json:', error);
    } finally {
      isLoadingDb = false;
    }
  };

  const performSearch = async (query) => {
    if (!query) {
      searchResults.innerHTML = '<div class="p-4 text-center" style="color:var(--color-text-muted);">Comienza a escribir para buscar en herramientas, tutoriales, glosario y mas...</div>';
      return;
    }

    if (!searchDatabase) await loadDatabase();
    if (!searchDatabase) return;

    const lowerQuery = query.toLowerCase();

    const filtered = searchDatabase.filter(item => {
      const title = (item.title || '').toLowerCase();
      const desc = (item.description || '').toLowerCase();
      const cat = (item.category || '').toLowerCase();
      const tags = (item.tags || []).join(' ').toLowerCase();
      return title.includes(lowerQuery) || desc.includes(lowerQuery) || cat.includes(lowerQuery) || tags.includes(lowerQuery);
    });

    renderResults(filtered.slice(0, 20));
  };

  const renderResults = (results) => {
    if (results.length === 0) {
      searchResults.innerHTML = '<div class="p-4 text-center" style="color:var(--color-text-muted);">No se encontraron resultados.</div>';
      return;
    }

    const html = results.map(item => `
      <a href="${item.path}" class="search-result-item">
        <div class="search-result-icon" style="background:${TYPE_COLORS[item.type] || 'rgba(59,130,246,0.1)'};">
          ${item.icon || '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>'}
        </div>
        <div class="search-result-content">
          <div class="search-result-title">${item.title}</div>
          <div class="search-result-category">
            <span style="font-size:10px;padding:2px 6px;border-radius:4px;background:${TYPE_COLORS[item.type] || 'rgba(59,130,246,0.1)'};">${TYPE_LABELS[item.type] || item.type}</span>
            ${item.category ? `<span style="margin-left:4px;">${item.category}</span>` : ''}
          </div>
        </div>
        <svg class="search-result-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
      </a>
    `).join('');

    searchResults.innerHTML = html;
  };

  const debouncedSearch = debounce((e) => performSearch(e.target.value.trim()), 250);
  if (searchInput) {
    searchInput.addEventListener('input', debouncedSearch);
  }

  const openModal = () => {
    if (!searchModal) return;
    searchModal.classList.add('modal-open');
    searchModal.setAttribute('aria-hidden', 'false');
    if (searchInput) {
      searchInput.value = '';
      searchResults.innerHTML = '<div class="p-4 text-center" style="color:var(--color-text-muted);">Comienza a escribir para buscar en herramientas, tutoriales, glosario y mas...</div>';
      setTimeout(() => searchInput.focus(), 50);
    }
    loadDatabase();
  };

  const closeModal = () => {
    if (searchModal) {
      searchModal.classList.remove('modal-open');
      searchModal.setAttribute('aria-hidden', 'true');
    }
  };

  openTriggers.forEach((trigger) => trigger.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    openModal();
  }));

  if (searchModal) {
    const closeBtn = searchModal.querySelector('.modal-close');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openModal();
    }
    if (e.key === 'Escape' && searchModal && searchModal.classList.contains('modal-open')) {
      closeModal();
    }
  });
}
