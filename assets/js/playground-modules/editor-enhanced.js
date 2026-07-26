/**
 * editor-enhanced.js
 * Motor de editor mejorado con syntax highlighting, format, minify, search/replace, line numbers.
 * Usado por: TypeScript, Python, PHP, Bash, PowerShell, Cron, Dockerfile, .gitignore, OpenAPI, TOML, INI, YAML, SVG, CSV, XML
 */

import { highlightCode, getLanguageName } from './syntax-highlight.js';

export function render(pg, container) {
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
          <button class="btn btn-outline btn-sm" id="pg-format">Formatear</button>
          <button class="btn btn-outline btn-sm" id="pg-minify">Minificar</button>
          <button class="btn btn-outline btn-sm" id="pg-clear">Limpiar</button>
        </div>
        <div class="playground-toolbar-right">
          <button class="btn btn-outline btn-sm" id="pg-search-btn">Buscar</button>
          <button class="btn btn-outline btn-sm" id="pg-copy">Copiar</button>
          <button class="btn btn-outline btn-sm" id="pg-download">Descargar</button>
          <button class="btn btn-outline btn-sm" id="pg-fullscreen">Pantalla completa</button>
        </div>
      </div>
      <div class="playground-search-bar hidden" id="pg-search-bar">
        <input type="text" id="pg-search-input" class="playground-search-input" placeholder="Buscar...">
        <input type="text" id="pg-replace-input" class="playground-search-input" placeholder="Reemplazar...">
        <button class="btn btn-outline btn-sm" id="pg-search-next">Siguiente</button>
        <button class="btn btn-outline btn-sm" id="pg-replace-one">Reemplazar</button>
        <button class="btn btn-outline btn-sm" id="pg-replace-all">Reemplazar todo</button>
        <button class="btn btn-outline btn-sm" id="pg-search-close">X</button>
      </div>
      <div class="playground-split">
        <div class="playground-editor-pane">
          <div class="playground-pane-header">
            <span>Editor</span>
            <div class="flex items-center gap-2">
              <span id="pg-lang-label" class="text-muted">${langName}</span>
              <span id="pg-line-count" class="text-muted">${lineCount} lineas</span>
            </div>
          </div>
          <div class="pg-editor-wrapper" id="pg-editor-wrapper">
            <div class="pg-editor-line-numbers" id="pg-line-numbers">
              ${Array.from({ length: lineCount }, (_, i) => `<div class="pg-editor-line-num">${i + 1}</div>`).join('')}
            </div>
            <div class="pg-editor-highlight-wrap">
              <pre class="pg-editor-highlight" id="pg-editor-highlight" aria-hidden="true"><code id="pg-highlight-code">${highlightCode(code, lang)}</code></pre>
              <textarea class="pg-editor-textarea" id="pg-editor" spellcheck="false" placeholder="Escribe tu codigo aqui...">${escapeHtml(code)}</textarea>
            </div>
          </div>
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

  const editor = document.getElementById('pg-editor');
  const output = document.getElementById('pg-output');
  const lineNumbers = document.getElementById('pg-line-numbers');
  const lineCountEl = document.getElementById('pg-line-count');
  const charCount = document.getElementById('pg-char-count');
  const cursorPos = document.getElementById('pg-cursor-pos');
  const highlightCode_ = document.getElementById('pg-highlight-code');
  const highlightPre = document.getElementById('pg-editor-highlight');

  function syncScroll() {
    highlightPre.scrollTop = editor.scrollTop;
    highlightPre.scrollLeft = editor.scrollLeft;
    lineNumbers.scrollTop = editor.scrollTop;
  }

  function updateLineNumbers() {
    const count = editor.value.split('\n').length;
    const current = lineNumbers.children.length;
    if (count !== current) {
      if (count > current) {
        const fragment = document.createDocumentFragment();
        for (let i = current; i < count; i++) {
          const div = document.createElement('div');
          div.className = 'pg-editor-line-num';
          div.textContent = i + 1;
          fragment.appendChild(div);
        }
        lineNumbers.appendChild(fragment);
      } else {
        while (lineNumbers.children.length > count) {
          lineNumbers.removeChild(lineNumbers.lastChild);
        }
      }
    }
    lineCountEl.textContent = `${count} lineas`;
    charCount.textContent = `${editor.value.length} caracteres`;
  }

  function updateHighlight() {
    highlightCode_.innerHTML = highlightCode(editor.value, lang);
    updateLineNumbers();
  }

  function updateCursorPos() {
    const pos = editor.selectionStart;
    const textBefore = editor.value.substring(0, pos);
    const textLines = textBefore.split('\n');
    cursorPos.textContent = `Ln ${textLines.length}, Col ${textLines[textLines.length - 1].length + 1}`;
  }

  function triggerInput() {
    updateHighlight();
    updateCursorPos();
    saveState();
  }

  editor.addEventListener('input', triggerInput);
  editor.addEventListener('click', updateCursorPos);
  editor.addEventListener('keyup', updateCursorPos);
  editor.addEventListener('scroll', syncScroll);

  syncScroll();
  updateHighlight();

  const ext = pg.fileExtension || getExt(lang);

  function getExt(l) {
    const map = { typescript: 'ts', python: 'py', php: 'php', bash: 'sh', powershell: 'ps1', cron: 'cron', dockerfile: 'Dockerfile', gitignore: '.gitignore', openapi: 'yaml', toml: 'toml', ini: 'ini', yaml: 'yaml', svg: 'svg', csv: 'csv', xml: 'xml' };
    return map[l] || 'txt';
  }

  function runCode() {
    const code = editor.value;
    if (lang === 'bash' || lang === 'powershell' || lang === 'cron' || lang === 'dockerfile' || lang === 'gitignore' || lang === 'toml' || lang === 'ini' || lang === 'openapi' || lang === 'yaml') {
      output.textContent = formatGenericOutput(code, lang);
      output.style.color = '';
    } else if (lang === 'typescript' || lang === 'python' || lang === 'php') {
      output.textContent = `[Vista previa] Codigo en ${lang.toUpperCase()} listo para copiar y usar en tu entorno.`;
      output.style.color = 'var(--color-text-muted)';
    } else {
      output.textContent = code;
      output.style.color = '';
    }
  }

  function formatGenericOutput(code, l) {
    const lines = code.split('\n');
    const result = lines.map((line, i) => {
      if (l === 'dockerfile' && line.trim().startsWith('#')) return `  [comment] ${line}`;
      if (l === 'dockerfile' && /^(FROM|RUN|COPY|ADD|CMD|ENTRYPOINT|ENV|ARG|EXPOSE|WORKDIR|USER|LABEL|VOLUME|ONBUILD|STOPSIGNAL|HEALTHCHECK|SHELL)/.test(line.trim())) {
        const parts = line.match(/^(\S+)\s*(.*)/);
        if (parts) return `  ${parts[1].padEnd(12)} ${parts[2]}`;
      }
      if (l === 'cron' && line.trim() && !line.trim().startsWith('#')) {
        return `  ${line.padEnd(20)} => ${explainCronField(line)}`;
      }
      return line;
    });
    return result.join('\n');
  }

  function explainCronField(line) {
    const parts = line.trim().split(/\s+/);
    if (parts.length < 5) return '';
    const [min, hour, dom, mon, dow] = parts;
    const desc = [];
    if (min !== '*') desc.push(`min=${min}`);
    if (hour !== '*') desc.push(`hora=${hour}`);
    if (dom !== '*') desc.push(`dia=${dom}`);
    if (mon !== '*') desc.push(`mes=${mon}`);
    if (dow !== '*') desc.push(`semana=${dow}`);
    return desc.length ? desc.join(', ') : 'Cada minuto';
  }

  function formatCode() {
    let code = editor.value;
    if (lang === 'json') {
      try { code = JSON.stringify(JSON.parse(code), null, 2); } catch {}
    } else if (lang === 'toml' || lang === 'ini' || lang === 'yaml') {
      code = code.replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n');
    } else {
      code = code.replace(/\t/g, '  ').replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n');
    }
    editor.value = code;
    triggerInput();
  }

  function minifyCode() {
    let code = editor.value;
    if (lang === 'json') {
      try { code = JSON.stringify(JSON.parse(code)); } catch {}
    } else if (lang === 'html' || lang === 'css') {
      code = code.replace(/\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
    } else {
      code = code.replace(/\n\s*/g, '\n').replace(/^\s+/gm, '').trim();
    }
    editor.value = code;
    triggerInput();
  }

  function saveState() {
    try { localStorage.setItem(`pg-${pg.slug}`, editor.value); } catch {}
  }

  function restoreState() {
    try {
      const saved = localStorage.getItem(`pg-${pg.slug}`);
      if (saved) { editor.value = saved; triggerInput(); }
    } catch {}
  }

  function setEditorValue(val) {
    editor.value = val;
    triggerInput();
  }

  document.getElementById('pg-run').addEventListener('click', runCode);
  document.getElementById('pg-format').addEventListener('click', formatCode);
  document.getElementById('pg-minify').addEventListener('click', minifyCode);
  document.getElementById('pg-clear').addEventListener('click', () => {
    editor.value = '';
    output.textContent = 'Haz clic en "Ejecutar" para ver el resultado.';
    output.style.color = '';
    triggerInput();
  });
  document.getElementById('pg-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(editor.value); if (window.showToast) window.showToast('Copiado', 'success'); } catch {}
  });
  document.getElementById('pg-copy-result').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(output.textContent); if (window.showToast) window.showToast('Resultado copiado', 'success'); } catch {}
  });
  document.getElementById('pg-download').addEventListener('click', () => {
    const blob = new Blob([editor.value], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${pg.slug}.${ext}`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  const pgContainer = document.getElementById('pg-container');
  const fsBtn = document.getElementById('pg-fullscreen');
  fsBtn.addEventListener('click', () => {
    pgContainer.classList.toggle('playground-fullscreen');
    fsBtn.textContent = pgContainer.classList.contains('playground-fullscreen') ? 'Salir' : 'Pantalla completa';
  });

  const searchBar = document.getElementById('pg-search-bar');
  const searchInput = document.getElementById('pg-search-input');
  const replaceInput = document.getElementById('pg-replace-input');

  document.getElementById('pg-search-btn').addEventListener('click', () => searchBar.classList.toggle('hidden'));
  document.getElementById('pg-search-close').addEventListener('click', () => searchBar.classList.add('hidden'));

  document.getElementById('pg-search-next').addEventListener('click', () => {
    const term = searchInput.value;
    if (!term) return;
    const idx = editor.value.indexOf(term, editor.selectionEnd);
    if (idx !== -1) { editor.setSelectionRange(idx, idx + term.length); editor.focus(); }
    else { const idx2 = editor.value.indexOf(term); if (idx2 !== -1) { editor.setSelectionRange(idx2, idx2 + term.length); editor.focus(); } }
  });

  document.getElementById('pg-replace-one').addEventListener('click', () => {
    if (editor.selectionStart !== editor.selectionEnd) {
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      editor.value = editor.value.substring(0, start) + replaceInput.value + editor.value.substring(end);
      editor.setSelectionRange(start, start + replaceInput.value.length);
      triggerInput();
    }
  });

  document.getElementById('pg-replace-all').addEventListener('click', () => {
    const term = searchInput.value;
    if (!term) return;
    editor.value = editor.value.split(term).join(replaceInput.value);
    triggerInput();
  });

  container.querySelectorAll('.playground-example-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setEditorValue(decodeURIComponent(btn.dataset.code));
      runCode();
    });
  });

  editor.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runCode(); }
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') { e.preventDefault(); searchBar.classList.toggle('hidden'); searchInput.focus(); }
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = editor.selectionStart, end = editor.selectionEnd;
      editor.value = editor.value.substring(0, s) + '  ' + editor.value.substring(end);
      editor.selectionStart = editor.selectionEnd = s + 2;
      triggerInput();
    }
  });

  restoreState();
  if (editor.value) runCode();
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
