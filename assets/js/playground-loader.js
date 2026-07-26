/**
 * playground-loader.js
 * Motor central de playgrounds. Soporta renderers especializados via registry y un editor basico por defecto.
 */

import { renderRelated } from './relations-loader.js';
import { getRenderer } from './playground-modules/index.js';
import { highlightCode, getLanguageName, createHighlightedEditor } from './playground-modules/syntax-highlight.js';

export function init() {
  const container = document.getElementById('playground-content');
  if (!container || container.dataset.pgInit) return;
  container.dataset.pgInit = '1';

  const pathParts = window.location.pathname.split('/').filter(p => p);
  const playgroundSlug = pathParts[pathParts.length - 1] === 'index.html'
    ? pathParts[pathParts.length - 2]
    : pathParts[pathParts.length - 1];

  if (!playgroundSlug) {
    container.innerHTML = '<p class="text-error">Error: Playground no encontrado en la URL.</p>';
    return;
  }

  container.innerHTML = '<div class="skeleton-loading" style="height: 400px; width: 100%; border-radius: 8px;"></div>';

  fetch('/data/playgrounds.json')
    .then(r => r.json())
    .then(playgrounds => {
      const pg = playgrounds.find(p => p.slug === playgroundSlug || p.id === playgroundSlug);

      if (!pg) {
        container.innerHTML = '<p class="text-error">Playground no encontrado en la base de datos.</p>';
        return;
      }

      const renderer = getRenderer(pg.id);

      if (renderer && typeof renderer.render === 'function') {
        renderer.render(pg, container);
      } else {
        renderBasic(pg, container, playgroundSlug);
      }

      renderRelated(pg).then(relatedHtml => {
        if (relatedHtml) container.insertAdjacentHTML('beforeend', relatedHtml);
      });
    })
    .catch(err => {
      console.error(err);
      container.innerHTML = '<p class="text-error">Error cargando los datos del playground.</p>';
    });
}

function renderBasic(pg, container, slug) {
  const lang = (pg.language || '').toLowerCase();
  const langName = getLanguageName(lang);
  const code = pg.defaultCode || '';
  const lines = code.split('\n');
  const lineCount = lines.length;

  container.innerHTML = `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category || 'Playground'}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="playground-container" id="pg-container">
      <div class="playground-toolbar">
        <div class="playground-toolbar-left">
          <button class="btn btn-primary btn-sm" id="pg-run">Ejecutar</button>
          <button class="btn btn-outline btn-sm" id="pg-clear">Limpiar</button>
          <button class="btn btn-outline btn-sm" id="pg-copy">Copiar</button>
        </div>
        <div class="playground-toolbar-right">
          <span id="pg-line-count" class="text-muted" style="font-size:11px;margin-right:8px;">${lineCount} lineas</span>
          <button class="btn btn-outline btn-sm" id="pg-download">Descargar</button>
          <button class="btn btn-outline btn-sm" id="pg-fullscreen">Pantalla completa</button>
        </div>
      </div>
      <div class="playground-split">
        <div class="playground-editor-pane">
          <div class="playground-pane-header">
            <span>Editor</span>
            <span id="pg-lang-label">${langName}</span>
          </div>
          <div id="pg-editor-mount"></div>
        </div>
        <div class="playground-result-pane">
          <div class="playground-pane-header">
            <span>Resultado</span>
            <button class="btn btn-outline btn-sm" id="pg-copy-result" style="padding:2px 8px;font-size:11px;">Copiar</button>
          </div>
          <div class="playground-result-output" id="pg-output">Haz clic en "Ejecutar" para ver el resultado.</div>
        </div>
      </div>
      <div class="playground-status-bar">
        <span id="pg-char-count">${code.length} caracteres</span>
        <span id="pg-cursor-pos">Ln 1, Col 1</span>
      </div>
    </div>
  `;

  if (pg.examples && pg.examples.length) {
    const exDiv = document.createElement('div');
    exDiv.className = 'playground-examples';
    exDiv.innerHTML = '<h4>Ejemplos</h4>' + pg.examples.map(ex =>
      `<button class="btn btn-outline btn-sm playground-example-btn" data-code="${encodeURIComponent(ex.code)}">${ex.title}</button>`
    ).join('');
    container.appendChild(exDiv);
  }

  const mount = document.getElementById('pg-editor-mount');
  const output = document.getElementById('pg-output');
  const lineCountEl = document.getElementById('pg-line-count');
  const charCount = document.getElementById('pg-char-count');
  const cursorPos = document.getElementById('pg-cursor-pos');

  let saveTimeout;
  const editor = createHighlightedEditor({
    container: mount,
    code: code,
    lang: lang,
    slug: slug,
    onInput: (val) => {
      const lc = val.split('\n').length;
      lineCountEl.textContent = `${lc} lineas`;
      charCount.textContent = `${val.length} caracteres`;
      clearTimeout(saveTimeout);
      saveTimeout = setTimeout(() => { try { localStorage.setItem(`pg-${slug}`, val); } catch {} }, 500);
    }
  });

  const textarea = editor.textarea;

  function updateCursorPos() {
    const pos = textarea.selectionStart;
    const textBefore = textarea.value.substring(0, pos);
    const textLines = textBefore.split('\n');
    cursorPos.textContent = `Ln ${textLines.length}, Col ${textLines[textLines.length - 1].length + 1}`;
  }
  textarea.addEventListener('click', updateCursorPos);
  textarea.addEventListener('keyup', updateCursorPos);

  const runCode = () => {
    const code = textarea.value;
    if (lang === 'html') {
      output.innerHTML = '';
      const iframe = document.createElement('iframe');
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = 'none';
      iframe.style.background = 'white';
      output.appendChild(iframe);
      iframe.contentDocument.open();
      iframe.contentDocument.write(code);
      iframe.contentDocument.close();
    } else if (lang === 'json') {
      try {
        output.textContent = JSON.stringify(JSON.parse(code), null, 2);
        output.style.color = '';
      } catch (e) {
        output.textContent = `Error: ${e.message}`;
        output.style.color = 'var(--color-error)';
      }
    } else if (lang === 'javascript') {
      try {
        const logs = [];
        const fakeConsole = { log: (...args) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' ')), error: (...args) => logs.push('[ERROR] ' + args.join(' ')), warn: (...args) => logs.push('[WARN] ' + args.join(' ')) };
        const fn = new Function('console', code);
        fn(fakeConsole);
        output.textContent = logs.join('\n') || '(sin salida)';
        output.style.color = '';
      } catch (e) {
        output.textContent = `Error: ${e.message}`;
        output.style.color = 'var(--color-error)';
      }
    } else if (lang === 'css') {
      output.innerHTML = `<div style="padding:16px;"><style>${code}</style><div class="css-preview-box" style="background:var(--color-bg-card);border-radius:8px;padding:24px;min-height:100px;">Elemento de prueba - aplica tus estilos CSS</div></div>`;
      output.style.color = '';
    } else if (lang === 'markdown') {
      output.innerHTML = parseMarkdown(code);
      output.style.color = '';
    } else {
      output.textContent = code;
      output.style.color = '';
    }
  };

  document.getElementById('pg-run').addEventListener('click', runCode);
  document.getElementById('pg-clear').addEventListener('click', () => {
    editor.setValue('');
    output.textContent = 'Haz clic en "Ejecutar" para ver el resultado.';
    output.style.color = '';
  });
  document.getElementById('pg-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(textarea.value); if (window.showToast) window.showToast('Copiado', 'success'); } catch {}
  });
  document.getElementById('pg-copy-result').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(output.textContent); if (window.showToast) window.showToast('Resultado copiado', 'success'); } catch {}
  });
  document.getElementById('pg-download').addEventListener('click', () => {
    const blob = new Blob([textarea.value], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${slug}.${lang === 'javascript' ? 'js' : lang}`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  const pgContainer = document.getElementById('pg-container');
  if (container.querySelector('#pg-fullscreen')) {
    document.getElementById('pg-fullscreen').addEventListener('click', () => {
      pgContainer.classList.toggle('playground-fullscreen');
    });
  }

  container.querySelectorAll('.playground-example-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      editor.setValue(decodeURIComponent(btn.dataset.code));
      runCode();
    });
  });

  textarea.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runCode(); }
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = textarea.selectionStart, end = textarea.selectionEnd;
      textarea.value = textarea.value.substring(0, start) + '  ' + textarea.value.substring(end);
      textarea.selectionStart = textarea.selectionEnd = start + 2;
      textarea.dispatchEvent(new Event('input'));
    }
  });

  const saved = localStorage.getItem(`pg-${slug}`);
  if (saved) { editor.setValue(saved); }
  if (textarea.value) runCode();
}

function parseMarkdown(md) {
  let html = md;
  html = html.replace(/^```(\w*)\n([\s\S]*?)^```/gm, (_, lang, code) => `<pre><code>${escapeHtml(code.trim())}</code></pre>`);
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  html = html.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');
  html = html.replace(/^\- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  html = html.replace(/^---$/gm, '<hr>');
  html = html.replace(/\n{2,}/g, '\n\n');
  html = html.split('\n').map(line => {
    if (line.startsWith('<h') || line.startsWith('<pre') || line.startsWith('<li') || line.startsWith('<blockquote') || line.startsWith('<hr') || line.startsWith('<ul')) return line;
    if (line.trim() === '') return '<br>';
    return `<p>${line}</p>`;
  }).join('\n');
  return html;
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

if (!window.__pgLoaderInit) {
  window.__pgLoaderInit = true;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
  } else {
    init();
  }
}
