/**
 * glossary-loader.js
 * Carga y renderiza terminos individuales del glosario desde JSON.
 */

import { renderRelated } from './relations-loader.js';

export function init() {
  const container = document.getElementById('glossary-content');
  if (!container) return;

  const pathParts = window.location.pathname.split('/').filter(p => p);
  const termSlug = pathParts[pathParts.length - 1] === 'index.html'
    ? pathParts[pathParts.length - 2]
    : pathParts[pathParts.length - 1];

  if (!termSlug) {
    container.innerHTML = '<p class="text-error">Error: Termino no encontrado en la URL.</p>';
    return;
  }

  container.innerHTML = `
    <div class="skeleton-loading" style="height: 40px; width: 30%; margin-bottom: 20px;"></div>
    <div class="skeleton-loading" style="height: 150px; width: 100%; border-radius: 8px; margin-bottom: 20px;"></div>
    <div class="skeleton-loading" style="height: 100px; width: 100%; border-radius: 8px;"></div>
  `;

  fetch('/data/glossary.json')
    .then(r => r.json())
    .then(glossary => {
      const termMeta = glossary.find(t => {
        const slug = (t.term || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
        return slug === termSlug || t.slug === termSlug;
      });

      if (!termMeta) {
        container.innerHTML = '<p class="text-error">Termino no encontrado en la base de datos.</p>';
        return;
      }

      if (termMeta.contentPath) {
        return fetch(termMeta.contentPath)
          .then(r => r.json())
          .then(content => ({ meta: termMeta, content }))
          .catch(() => ({ meta: termMeta, content: null }));
      }

      return { meta: termMeta, content: null };
    })
    .then((result) => {
      if (!result) return;
      const { meta, content } = result;
      let html = `
        <header class="glossary-term-header">
          <div class="flex items-center gap-3 mb-2">
            ${meta.category ? `<span class="badge" style="background-color:rgba(59,130,246,0.1);color:var(--color-primary);border-color:rgba(59,130,246,0.2);">${meta.category}</span>` : ''}
          </div>
          <h1 class="text-gradient">${meta.term}</h1>
          ${meta.full && meta.full !== meta.term ? `<p class="glossary-term-full">${meta.full}</p>` : ''}
          <p class="text-muted">${meta.definition || meta.description || ''}</p>
        </header>
      `;

      if (content) {
        if (content.description) {
          html += `<div class="glossary-section"><h3>Descripcion</h3><p>${content.description}</p></div>`;
        }

        if (content.examples && content.examples.length) {
          html += '<div class="glossary-section"><h3>Ejemplos</h3><div class="glossary-examples">';
          content.examples.forEach(ex => {
            html += `
              <div class="glossary-example-item">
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
              </div>
            `;
          });
          html += '</div></div>';
        }

        if (content.history) {
          html += `<div class="glossary-section"><h3>Historia</h3><p>${content.history}</p></div>`;
        }

        if (content.useCases && content.useCases.length) {
          html += '<div class="glossary-section"><h3>Casos de Uso</h3><ul>';
          content.useCases.forEach(uc => {
            html += `<li>${uc}</li>`;
          });
          html += '</ul></div>';
        }
      }

      if (meta.relatedTerms && meta.relatedTerms.length) {
        html += '<div class="glossary-section"><h3>Terminos Relacionados</h3><div class="glossary-related-list">';
        meta.relatedTerms.forEach(t => {
          const slug = t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          html += `<a href="/glossary/${slug}/" class="badge badge-primary">${t}</a>`;
        });
        html += '</div></div>';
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
      container.innerHTML = '<p class="text-error">Error cargando los datos del termino.</p>';
    });
}
