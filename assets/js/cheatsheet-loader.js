/**
 * cheatsheet-loader.js
 * Módulo para cargar y renderizar Cheat Sheets dinámicamente.
 * Soporta: monolithic cheatsheets.json (legacy) + category JSON files (new).
 */

import { renderRelated } from './relations-loader.js';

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

let allCheatsheets = null;

async function loadAllCheatsheets() {
  if (allCheatsheets) return allCheatsheets;
  allCheatsheets = {};

  // Load legacy monolithic file
  try {
    const res = await fetch('/data/cheatsheets.json');
    if (res.ok) {
      const data = await res.json();
      Object.assign(allCheatsheets, data);
    }
  } catch {}

  // Load category files
  const loads = CATEGORY_FILES.map(async (file) => {
    try {
      const res = await fetch(file);
      if (res.ok) {
        const data = await res.json();
        Object.assign(allCheatsheets, data);
      }
    } catch {}
  });

  await Promise.all(loads);
  return allCheatsheets;
}

function renderHeader(sheet) {
  return `
    <header class="mb-8">
      <div class="flex items-center gap-4 mb-2">
        <div class="tool-icon-wrapper" style="background:rgba(255,255,255,0.1); width:48px; height:48px;">
          ${sheet.icon || ''}
        </div>
        <div>
          <h1 class="text-gradient" style="margin:0;">${sheet.title}</h1>
          ${sheet.category ? `<span class="badge badge-primary" style="margin-top:4px;">${sheet.category}</span>` : ''}
        </div>
      </div>
      <p class="text-muted" style="margin-top:8px;">${sheet.description}</p>
    </header>
  `;
}

function renderNewSchema(sheet) {
  let html = '';

  // 📖 Introducción
  if (sheet.introduction) {
    html += `<section class="cheatsheet-section"><h3>📖 Introducción</h3><div class="text-muted" style="line-height:1.7;">${sheet.introduction}</div></section>`;
  }

  // ⚙️ Sintaxis
  if (sheet.syntax) {
    html += `<section class="cheatsheet-section"><h3>⚙️ Sintaxis</h3>`;
    if (Array.isArray(sheet.syntax)) {
      sheet.syntax.forEach(s => {
        html += `<div class="code-block-wrapper"><pre class="code-block-pre"><code class="code-block-code">${s}</code></pre></div>`;
      });
    } else {
      html += `<div class="code-block-wrapper"><pre class="code-block-pre"><code class="code-block-code">${sheet.syntax}</code></pre></div>`;
    }
    html += `</section>`;
  }

  // 📝 Opciones y parámetros
  if (sheet.options && sheet.options.length) {
    html += `<section class="cheatsheet-section"><h3>📝 Opciones y Parámetros</h3>`;
    html += `<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:var(--font-size-sm);">
      <thead><tr style="border-bottom:2px solid var(--color-border);">
        <th style="text-align:left;padding:8px 12px;">Opción</th>
        <th style="text-align:left;padding:8px 12px;">Descripción</th>
      </tr></thead><tbody>`;
    sheet.options.forEach(opt => {
      html += `<tr style="border-bottom:1px solid var(--color-border);">
        <td style="padding:8px 12px;"><code style="background:rgba(59,130,246,0.1);padding:2px 6px;border-radius:4px;">${opt.flag || opt.option || ''}</code></td>
        <td style="padding:8px 12px;">${opt.description || opt.desc || ''}</td>
      </tr>`;
    });
    html += `</tbody></table></div></section>`;
  }

  // 💻 Ejemplos básicos
  if (sheet.basicExamples && sheet.basicExamples.length) {
    html += `<section class="cheatsheet-section"><h3>💻 Ejemplos Básicos</h3>`;
    sheet.basicExamples.forEach(ex => {
      html += `
        <div class="code-block-wrapper">
          <div class="code-block-header">
            <span class="code-block-desc">${ex.desc || ex.description || ''}</span>
            <button class="code-block-btn-copy" data-cmd="${encodeURIComponent(ex.cmd || ex.code || '')}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              Copiar
            </button>
          </div>
          <pre class="code-block-pre"><code class="code-block-code">${ex.cmd || ex.code || ''}</code></pre>
        </div>`;
    });
    html += `</section>`;
  }

  // 🚀 Ejemplos avanzados
  if (sheet.advancedExamples && sheet.advancedExamples.length) {
    html += `<section class="cheatsheet-section"><h3>🚀 Ejemplos Avanzados</h3>`;
    sheet.advancedExamples.forEach(ex => {
      html += `
        <div class="code-block-wrapper">
          <div class="code-block-header">
            <span class="code-block-desc">${ex.desc || ex.description || ''}</span>
            <button class="code-block-btn-copy" data-cmd="${encodeURIComponent(ex.cmd || ex.code || '')}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              Copiar
            </button>
          </div>
          <pre class="code-block-pre"><code class="code-block-code">${ex.cmd || ex.code || ''}</code></pre>
        </div>`;
    });
    html += `</section>`;
  }

  // ⚠️ Errores comunes
  if (sheet.commonErrors && sheet.commonErrors.length) {
    html += `<section class="cheatsheet-section"><h3>⚠️ Errores Comunes</h3>`;
    sheet.commonErrors.forEach(err => {
      html += `<div style="margin-bottom:12px;padding:12px;border-left:3px solid rgba(239,68,68,0.5);background:rgba(239,68,68,0.05);border-radius:0 8px 8px 0;">
        <strong style="color:var(--color-error);">${err.error || err.title || ''}</strong>
        <p class="text-muted" style="margin:4px 0 0;">${err.solution || err.fix || err.description || ''}</p>
      </div>`;
    });
    html += `</section>`;
  }

  // 💡 Buenas prácticas
  if (sheet.bestPractices && sheet.bestPractices.length) {
    html += `<section class="cheatsheet-section"><h3>💡 Buenas Prácticas</h3>`;
    html += `<ul style="list-style:disc;padding-left:20px;line-height:2;">`;
    sheet.bestPractices.forEach(bp => {
      const text = typeof bp === 'string' ? bp : bp.text || bp.tip || '';
      html += `<li class="text-muted">${text}</li>`;
    });
    html += `</ul></section>`;
  }

  // Legacy sections (backward compat)
  if (sheet.sections && sheet.sections.length) {
    sheet.sections.forEach(sec => {
      html += `<section class="cheatsheet-section"><h3>${sec.name}</h3>`;
      sec.commands.forEach(cmd => {
        html += `
          <div class="code-block-wrapper">
            <div class="code-block-header">
              <span class="code-block-desc">${cmd.desc}</span>
              <button class="code-block-btn-copy" data-cmd="${encodeURIComponent(cmd.cmd)}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                Copiar
              </button>
            </div>
            <pre class="code-block-pre"><code class="code-block-code">${cmd.cmd}</code></pre>
          </div>`;
      });
      html += `</section>`;
    });
  }

  // 🔗 Comandos relacionados
  if (sheet.relatedCommands && sheet.relatedCommands.length) {
    html += `<section class="cheatsheet-section"><h3>🔗 Comandos Relacionados</h3>`;
    html += `<div style="display:flex;flex-wrap:wrap;gap:8px;">`;
    sheet.relatedCommands.forEach(rc => {
      const name = typeof rc === 'string' ? rc : rc.name || rc.cmd || '';
      const href = typeof rc === 'string' ? `/cheatsheets/${rc}/` : (rc.href || `/cheatsheets/${name}/`);
      html += `<a href="${href}" class="badge badge-primary" style="text-decoration:none;">${name}</a>`;
    });
    html += `</div></section>`;
  }

  // 📚 Enlaces
  if (sheet.resources && sheet.resources.length) {
    html += `<section class="cheatsheet-section"><h3>📚 Recursos</h3>`;
    html += `<ul style="list-style:disc;padding-left:20px;line-height:2;">`;
    sheet.resources.forEach(r => {
      const text = typeof r === 'string' ? r : r.title || r.name || '';
      const href = typeof r === 'string' ? '#' : (r.href || r.url || '#');
      html += `<li><a href="${href}" style="color:var(--color-primary);text-decoration:none;">${text}</a></li>`;
    });
    html += `</ul></section>`;
  }

  // ❓ Preguntas frecuentes
  if (sheet.faq && sheet.faq.length) {
    html += `<section class="cheatsheet-section"><h3>❓ Preguntas Frecuentes</h3>`;
    sheet.faq.forEach(item => {
      html += `<details style="margin-bottom:8px;padding:12px;background:var(--color-surface);border-radius:8px;border:1px solid var(--color-border);">
        <summary style="cursor:pointer;font-weight:600;">${item.q || item.question || ''}</summary>
        <p class="text-muted" style="margin-top:8px;line-height:1.6;">${item.a || item.answer || ''}</p>
      </details>`;
    });
    html += `</section>`;
  }

  return html;
}

function renderLegacySheet(sheet) {
  let html = '';
  sheet.sections.forEach(sec => {
    html += `<section class="cheatsheet-section"><h3>${sec.name}</h3>`;
    sec.commands.forEach(cmd => {
      html += `
        <div class="code-block-wrapper">
          <div class="code-block-header">
            <span class="code-block-desc">${cmd.desc}</span>
            <button class="code-block-btn-copy" data-cmd="${encodeURIComponent(cmd.cmd)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              Copiar
            </button>
          </div>
          <pre class="code-block-pre"><code class="code-block-code">${cmd.cmd}</code></pre>
        </div>`;
    });
    html += `</section>`;
  });
  return html;
}

function isNewSchema(sheet) {
  return sheet.introduction || sheet.syntax || sheet.basicExamples || sheet.advancedExamples;
}

export function init() {
  const container = document.getElementById('cheatsheet-content');
  if (!container) return;

  const pathParts = window.location.pathname.split('/').filter(p => p);
  const cheatId = pathParts[pathParts.length - 1] === 'index.html' ? pathParts[pathParts.length - 2] : pathParts[pathParts.length - 1];

  if (!cheatId) {
    container.innerHTML = '<p class="text-error">Error: ID de Cheat Sheet no encontrado en la URL.</p>';
    return;
  }

  container.innerHTML = `
    <div class="skeleton-loading" style="height: 40px; width: 30%; margin-bottom: 20px;"></div>
    <div class="skeleton-loading" style="height: 100px; width: 100%; border-radius: 8px; margin-bottom: 20px;"></div>
    <div class="skeleton-loading" style="height: 100px; width: 100%; border-radius: 8px;"></div>
  `;

  loadAllCheatsheets().then(data => {
    const sheet = data[cheatId];
    if (!sheet) {
      container.innerHTML = '<p class="text-error">Cheat Sheet no encontrado en la base de datos.</p>';
      return;
    }

    let html = renderHeader(sheet);
    html += isNewSchema(sheet) ? renderNewSchema(sheet) : renderLegacySheet(sheet);

    container.innerHTML = html;

    renderRelated(sheet).then(relatedHtml => {
      if (relatedHtml) container.insertAdjacentHTML('beforeend', relatedHtml);
    });

    container.querySelectorAll('.code-block-btn-copy').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const btnEl = e.currentTarget;
        const cmdText = decodeURIComponent(btnEl.getAttribute('data-cmd'));
        try {
          await navigator.clipboard.writeText(cmdText);
          const originalHTML = btnEl.innerHTML;
          btnEl.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="20 6 9 17 4 12"/></svg> ¡Copiado!`;
          setTimeout(() => btnEl.innerHTML = originalHTML, 2000);
        } catch(err) {
          console.error(err);
        }
      });
    });
  }).catch(err => {
    console.error(err);
    container.innerHTML = '<p class="text-error">Error cargando los datos.</p>';
  });
}
