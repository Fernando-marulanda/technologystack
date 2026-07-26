/**
 * tutorial-loader.js
 * Carga y renderiza tutoriales individuales desde JSON.
 */

import { renderRelated } from './relations-loader.js';

export function init() {
  const container = document.getElementById('tutorial-content');
  if (!container) return;

  const pathParts = window.location.pathname.split('/').filter(p => p);
  const tutorialSlug = pathParts[pathParts.length - 1] === 'index.html'
    ? pathParts[pathParts.length - 2]
    : pathParts[pathParts.length - 1];

  if (!tutorialSlug) {
    container.innerHTML = '<p class="text-error">Error: Tutorial no encontrado en la URL.</p>';
    return;
  }

  container.innerHTML = `
    <div class="skeleton-loading" style="height: 40px; width: 30%; margin-bottom: 20px;"></div>
    <div class="skeleton-loading" style="height: 200px; width: 100%; border-radius: 8px; margin-bottom: 20px;"></div>
    <div class="skeleton-loading" style="height: 200px; width: 100%; border-radius: 8px;"></div>
  `;

  Promise.all([
    fetch('/data/tutorials.json').then(r => r.json()),
    fetch('/data/search-index.json').then(r => r.json()).catch(() => [])
  ])
    .then(([tutorials, searchIndex]) => {
      const tutorialMeta = tutorials.find(t =>
        t.slug === tutorialSlug || t.id === tutorialSlug
      );

      if (!tutorialMeta) {
        container.innerHTML = '<p class="text-error">Tutorial no encontrado en la base de datos.</p>';
        return;
      }

      if (tutorialMeta.contentPath) {
        return fetch(tutorialMeta.contentPath)
          .then(r => r.json())
          .then(content => ({ meta: tutorialMeta, content }))
          .catch(() => ({ meta: tutorialMeta, content: null }));
      }

      return { meta: tutorialMeta, content: null };
    })
    .then((result) => {
      if (!result) return;
      const { meta, content } = result;
      const difficultyColors = {
        'Basico': 'background-color: rgba(34, 197, 94, 0.1); color: var(--color-secondary); border-color: rgba(34, 197, 94, 0.2);',
        'Intermedio': 'background-color: rgba(59, 130, 246, 0.1); color: var(--color-primary); border-color: rgba(59, 130, 246, 0.2);',
        'Avanzado': 'background-color: rgba(239, 68, 68, 0.1); color: var(--color-error); border-color: rgba(239, 68, 68, 0.2);'
      };

      let html = `
        <header class="tutorial-detail-header">
          <div class="tutorial-meta">
            <span class="badge" style="${difficultyColors[meta.difficulty] || ''}">${meta.difficulty}</span>
            <span class="badge">${meta.readTime}</span>
            <span class="badge">${meta.category}</span>
            ${meta.author ? `<span style="font-size:var(--font-size-xs);color:var(--color-text-muted);">por ${meta.author}</span>` : ''}
            ${meta.date ? `<span style="font-size:var(--font-size-xs);color:var(--color-text-muted);">${meta.date}</span>` : ''}
          </div>
          <h1 class="text-gradient">${meta.title}</h1>
          <p class="text-muted" style="margin-top:8px;">${meta.description}</p>
        </header>
      `;

      if (content) {
        if (content.introduction) {
          html += `<div class="tutorial-content"><p>${content.introduction}</p></div>`;
        }

        if (content.sections) {
          html += '<div class="tutorial-content">';
          content.sections.forEach(section => {
            html += `<h2>${section.title}</h2>`;
            if (section.content) html += `<p>${section.content}</p>`;
            if (section.code) {
              html += `
                <div class="code-block-wrapper">
                  <div class="code-block-header">
                    <span class="code-block-desc">${section.codeLanguage || 'code'}</span>
                    <button class="code-block-btn-copy" data-cmd="${encodeURIComponent(section.code)}">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                      Copiar
                    </button>
                  </div>
                  <pre class="code-block-pre"><code class="code-block-code">${section.code}</code></pre>
                </div>
              `;
            }
          });
          html += '</div>';
        }

        if (content.conclusion) {
          html += `<div class="tutorial-content mt-8"><h2>Conclusion</h2><p>${content.conclusion}</p></div>`;
        }

        if (content.faq && content.faq.length) {
          html += '<div class="tutorial-faq mt-8"><h2>Preguntas Frecuentes</h2>';
          content.faq.forEach(f => {
            html += `<div class="tutorial-faq-item"><h4>${f.question}</h4><p>${f.answer}</p></div>`;
          });
          html += '</div>';
        }
      } else {
        html += `<div class="tutorial-content"><p>${meta.description}</p></div>`;
      }

      if (meta.tags && meta.tags.length) {
        html += '<div class="tutorial-related"><h3>Etiquetas</h3><div class="glossary-tags">';
        meta.tags.forEach(t => {
          html += `<span class="badge">${t}</span>`;
        });
        html += '</div></div>';
      }

      container.innerHTML = html;

      renderRelated(meta).then(relatedHtml => {
        if (relatedHtml) {
          container.insertAdjacentHTML('beforeend', relatedHtml);
        }
      });

      const copyBtns = container.querySelectorAll('.code-block-btn-copy');
      copyBtns.forEach(btn => {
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
      container.innerHTML = '<p class="text-error">Error cargando los datos del tutorial.</p>';
    });
}
