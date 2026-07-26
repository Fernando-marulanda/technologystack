/**
 * json-loader.js
 * Módulo para cargar e inyectar dinámicamente el HTML desde archivos JSON.
 */

import { renderPagination, getSavedPage } from './pagination.js';

export const JSONLoader = {
  _toolListState: { search: '', category: 'all', page: getSavedPage('tools-page') },

  async fetchJSON(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error(`Error cargando JSON desde ${url}:`, error);
      return null;
    }
  },

  getSkeletonHTML(count = 3) {
    let html = '';
    for (let i = 0; i < count; i += 1) {
      html += `
        <div class="card tool-card" style="border-color:transparent;">
          <div class="card-body">
            <div class="skeleton-loading" style="height: 48px; width: 48px; border-radius: 8px; margin-bottom: 12px;"></div>
            <div class="skeleton-loading" style="height: 24px; width: 60%; margin-bottom: 12px;"></div>
            <div class="skeleton-loading" style="height: 16px; width: 90%; margin-bottom: 8px;"></div>
            <div class="skeleton-loading" style="height: 16px; width: 70%; margin-bottom: 16px;"></div>
            <div class="skeleton-loading" style="height: 20px; width: 80px; border-radius: 12px;"></div>
          </div>
        </div>
      `;
    }
    return html;
  },

  getCategoryOptions(tools) {
    const categories = [...new Set(tools.map((tool) => tool.category).filter(Boolean))].sort();
    return categories;
  },

  bindToolListControls(containerId, options = {}) {
    const searchInput = document.getElementById('tools-search');
    const categorySelect = document.getElementById('tools-category-filter');

    if (searchInput && !searchInput.dataset.bound) {
      searchInput.dataset.bound = 'true';
      searchInput.addEventListener('input', (event) => {
        this._toolListState.search = event.target.value.trim().toLowerCase();
        this._toolListState.page = 1;
        this.renderToolCards(containerId, null, options);
      });
    }

    if (categorySelect && !categorySelect.dataset.bound) {
      categorySelect.dataset.bound = 'true';
      categorySelect.addEventListener('change', (event) => {
        this._toolListState.category = event.target.value;
        this._toolListState.page = 1;
        this.renderToolCards(containerId, null, options);
      });
    }
  },

  renderToolsPagination(totalPages, currentPage, containerId, options = {}) {
    const paginationContainer = document.getElementById('tools-pagination');
    if (!paginationContainer) return;

    renderPagination(paginationContainer, {
      currentPage,
      totalPages,
      storageKey: 'tools-page',
      onPageChange: (page) => {
        this._toolListState.page = page;
        this.renderToolCards(containerId, null, options);
      }
    });
  },

  async renderToolCards(containerId, limit = null, options = {}) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const hasControls = Boolean(document.getElementById('tools-search') && document.getElementById('tools-category-filter') && document.getElementById('tools-results-count') && document.getElementById('tools-pagination'));
    const isToolsPage = options.enableControls || hasControls;
    const pageSize = options.pageSize || 12;

    container.innerHTML = this.getSkeletonHTML(limit || 4);

    const tools = await this.fetchJSON('/data/tools.json');
    if (!tools || tools.length === 0) {
      container.innerHTML = '<div class="text-muted">No se encontraron herramientas.</div>';
      return;
    }

    let dataToRender = limit ? tools.slice(0, limit) : tools;

    if (isToolsPage) {
      const searchInput = document.getElementById('tools-search');
      const categorySelect = document.getElementById('tools-category-filter');
      const resultsCount = document.getElementById('tools-results-count');

      if (searchInput && !searchInput.dataset.bound) {
        searchInput.dataset.bound = 'true';
        searchInput.addEventListener('input', (event) => {
          this._toolListState.search = event.target.value.trim().toLowerCase();
          this._toolListState.page = 1;
          this.renderToolCards(containerId, null, options);
        });
      }

      if (categorySelect && !categorySelect.dataset.bound) {
        categorySelect.dataset.bound = 'true';
        categorySelect.addEventListener('change', (event) => {
          this._toolListState.category = event.target.value;
          this._toolListState.page = 1;
          this.renderToolCards(containerId, null, options);
        });
      }

      const currentSearch = this._toolListState.search || (searchInput ? searchInput.value.trim().toLowerCase() : '');
      const currentCategory = this._toolListState.category || (categorySelect ? categorySelect.value : 'all');

      if (searchInput) {
        searchInput.value = searchInput.value || '';
      }

      if (categorySelect) {
        const categories = this.getCategoryOptions(tools);
        if (categorySelect.children.length <= 1) {
          categories.forEach((category) => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categorySelect.appendChild(option);
          });
        }
        categorySelect.value = currentCategory;
      }

      dataToRender = tools.filter((tool) => {
        const matchesCategory = currentCategory === 'all' || tool.category === currentCategory;
        const haystack = `${tool.title} ${tool.description} ${tool.keywords?.join(' ') || ''}`.toLowerCase();
        const matchesSearch = !currentSearch || haystack.includes(currentSearch);
        return matchesCategory && matchesSearch;
      });

      const totalPages = Math.max(1, Math.ceil(dataToRender.length / pageSize));
      const currentPage = Math.min(Math.max(1, this._toolListState.page || 1), totalPages);
      this._toolListState.page = currentPage;

      const start = (currentPage - 1) * pageSize;
      dataToRender = dataToRender.slice(start, start + pageSize);

      if (resultsCount) {
        resultsCount.textContent = `${dataToRender.length} herramientas mostradas de ${tools.length} · ${currentPage}/${totalPages} páginas`;
      }

      this.renderToolsPagination(totalPages, currentPage, containerId, options);
    }

    const html = dataToRender.map((tool) => {
      let colorStyle = '';
      if (tool.category?.toLowerCase() === 'security') {
        colorStyle = 'background-color: rgba(34, 197, 94, 0.1); color: var(--color-secondary);';
      } else if (tool.category?.toLowerCase() === 'encoding') {
        colorStyle = 'background-color: rgba(245, 158, 11, 0.1); color: var(--color-warning);';
      }

      const badgeStyle = tool.category?.toLowerCase() === 'security'
        ? 'background-color: rgba(34, 197, 94, 0.1); color: var(--color-secondary); border-color: rgba(34, 197, 94, 0.2);'
        : 'background-color: rgba(59, 130, 246, 0.1); color: var(--color-primary); border-color: rgba(59, 130, 246, 0.2);';

      return `
        <a href="${tool.path}" class="card tool-card" style="text-decoration:none; color:inherit; display:block;">
          <div class="card-body">
            <div class="tool-icon-wrapper" style="${colorStyle}">
              ${tool.icon}
            </div>
            <h3 class="tool-title">${tool.title}</h3>
            <p class="tool-desc">${tool.description}</p>
            <span class="badge" style="${badgeStyle}">${tool.category}</span>
          </div>
        </a>
      `;
    }).join('');

    if (!dataToRender.length) {
      container.innerHTML = '<div class="text-muted">No se encontraron herramientas con esos filtros.</div>';
      return;
    }

    container.innerHTML = html;
  }
};
