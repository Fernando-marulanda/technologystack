/**
 * comparison-loader.js
 * Carga y renderiza comparativas individuales desde JSON.
 */

import { renderRelated } from './relations-loader.js';

export function init() {
  const container = document.getElementById('comparison-content');
  if (!container) return;

  const pathParts = window.location.pathname.split('/').filter(p => p);
  const comparisonSlug = pathParts[pathParts.length - 1] === 'index.html'
    ? pathParts[pathParts.length - 2]
    : pathParts[pathParts.length - 1];

  if (!comparisonSlug) {
    container.innerHTML = '<p class="text-error">Error: Comparativa no encontrada en la URL.</p>';
    return;
  }

  container.innerHTML = `
    <div class="skeleton-loading" style="height: 40px; width: 30%; margin-bottom: 20px;"></div>
    <div class="skeleton-loading" style="height: 200px; width: 100%; border-radius: 8px; margin-bottom: 20px;"></div>
    <div class="skeleton-loading" style="height: 200px; width: 100%; border-radius: 8px;"></div>
  `;

  Promise.all([
    fetch('/data/comparisons.json').then(r => r.json()),
    fetch('/data/search-index.json').then(r => r.json()).catch(() => [])
  ])
    .then(([comparisons, searchIndex]) => {
      const compMeta = comparisons.find(c =>
        c.id === comparisonSlug || c.slug === comparisonSlug
      );

      if (!compMeta) {
        container.innerHTML = '<p class="text-error">Comparativa no encontrada en la base de datos.</p>';
        return;
      }

      if (compMeta.contentPath) {
        return fetch(compMeta.contentPath)
          .then(r => r.json())
          .then(content => ({ meta: compMeta, content }))
          .catch(() => ({ meta: compMeta, content: null }));
      }

      return { meta: compMeta, content: compMeta };
    })
    .then((result) => {
      if (!result) return;
      const { meta, content } = result;
      if (!content) {
        container.innerHTML = '<p class="text-error">Contenido de la comparativa no disponible.</p>';
        return;
      }

      let html = `
        <header class="mb-8">
          <div class="flex items-center gap-3 mb-2">
            ${meta.category ? `<span class="badge" style="background-color:rgba(59,130,246,0.1);color:var(--color-primary);border-color:rgba(59,130,246,0.2);">${meta.category}</span>` : ''}
          </div>
          <h1 class="text-gradient">${content.title || meta.title}</h1>
          <p class="text-muted" style="margin-top:8px;">${content.summary || meta.summary || ''}</p>
        </header>
      `;

      if (content.a && content.b) {
        html += `
          <div class="comparison-header">
            <div class="comparison-option">
              <h3>${content.a.name}</h3>
              <p>${content.a.description || ''}</p>
            </div>
            <div class="comparison-option">
              <h3>${content.b.name}</h3>
              <p>${content.b.description || ''}</p>
            </div>
          </div>
        `;
      }

      if (content.items && content.items.length) {
        html += '<div class="comparison-table-wrapper"><table class="comparison-table"><thead><tr>';
        html += `<th>Aspecto</th><th>${content.a?.name || 'A'}</th><th>${content.b?.name || 'B'}</th>`;
        html += '</tr></thead><tbody>';
        content.items.forEach(item => {
          html += `<tr><td>${item.aspect}</td><td>${item.a}</td><td>${item.b}</td></tr>`;
        });
        html += '</tbody></table></div>';
      }

      if ((content.a?.advantages || content.a?.disadvantages) || (content.b?.advantages || content.b?.disadvantages)) {
        html += `
          <div class="comparison-pros-cons">
            <div class="comparison-pros">
              <h4>${content.a?.name || 'A'} - Ventajas</h4>
              <ul>${(content.a?.advantages || []).map(v => `<li>${v}</li>`).join('')}</ul>
            </div>
            <div class="comparison-cons">
              <h4>${content.b?.name || 'B'} - Ventajas</h4>
              <ul>${(content.b?.advantages || []).map(v => `<li>${v}</li>`).join('')}</ul>
            </div>
          </div>
        `;
      }

      if (content.whenToUseA || content.whenToUseB) {
        html += `
          <div class="comparison-when-to-use">
            <div class="comparison-when-card">
              <h4>Cuando usar ${content.a?.name || 'A'}</h4>
              <p>${content.whenToUseA}</p>
            </div>
            <div class="comparison-when-card">
              <h4>Cuando usar ${content.b?.name || 'B'}</h4>
              <p>${content.whenToUseB}</p>
            </div>
          </div>
        `;
      }

      if (content.examples && content.examples.length) {
        html += '<div class="glossary-section mt-6"><h3>Ejemplos</h3>';
        content.examples.forEach(ex => {
          html += `
            <div class="code-block-wrapper">
              <div class="code-block-header">
                <span class="code-block-desc">${ex.title}</span>
                <button class="code-block-btn-copy" data-cmd="${encodeURIComponent(ex.code)}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                  Copiar
                </button>
              </div>
              <pre class="code-block-pre"><code class="code-block-code">${ex.code}</code></pre>
            </div>
          `;
        });
        html += '</div>';
      }

      if (content.faq && content.faq.length) {
        html += '<div class="tutorial-faq mt-8"><h2>Preguntas Frecuentes</h2>';
        content.faq.forEach(f => {
          html += `<div class="tutorial-faq-item"><h4>${f.question}</h4><p>${f.answer}</p></div>`;
        });
        html += '</div>';
      }

      if (meta.tags && meta.tags.length) {
        html += '<div class="glossary-tags mt-6">';
        meta.tags.forEach(t => {
          html += `<span class="badge">${t}</span>`;
        });
        html += '</div>';
      }

      container.innerHTML = html;

      renderRelated(meta).then(relatedHtml => {
        if (relatedHtml) {
          container.insertAdjacentHTML('beforeend', relatedHtml);
        }
      });

      container.querySelectorAll('.code-block-btn-copy').forEach(btn => {
        btn.addEventListener('click', async (e) => {
          const btnEl = e.currentTarget;
          const cmdText = decodeURIComponent(btnEl.getAttribute('data-cmd'));
          try {
            await navigator.clipboard.writeText(cmdText);
            const originalHTML = btnEl.innerHTML;
            btnEl.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="20 6 9 17 4 12"/></svg> Copiado!`;
            setTimeout(() => btnEl.innerHTML = originalHTML, 2000);
          } catch(err) { console.error(err); }
        });
      });
    })
    .catch(err => {
      console.error(err);
      container.innerHTML = '<p class="text-error">Error cargando los datos de la comparativa.</p>';
    });
}
