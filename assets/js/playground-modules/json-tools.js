/**
 * json-tools.js
 * JSON Playground avanzado: Validator, Tree Viewer, Formatter, Minifier, Diff, Statistics, Converters.
 */

export function render(pg, container) {
  container.innerHTML = `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category || 'Data'}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="pg-json-tools">
      <div class="playground-toolbar">
        <div class="playground-toolbar-left">
          <button class="btn btn-primary btn-sm" id="pg-json-validate">Validar</button>
          <button class="btn btn-outline btn-sm" id="pg-json-format">Formatear</button>
          <button class="btn btn-outline btn-sm" id="pg-json-minify">Minificar</button>
          <button class="btn btn-outline btn-sm" id="pg-json-tree">Arbol</button>
          <button class="btn btn-outline btn-sm" id="pg-json-stats">Estadisticas</button>
        </div>
        <div class="playground-toolbar-right">
          <button class="btn btn-outline btn-sm" id="pg-json-copy">Copiar</button>
          <button class="btn btn-outline btn-sm" id="pg-json-download">Descargar</button>
        </div>
      </div>
      <div class="pg-json-status" id="pg-json-status"></div>
      <div class="playground-split">
        <div class="playground-editor-pane">
          <div class="playground-pane-header">
            <span>Editor JSON</span>
            <span id="pg-json-lang" class="text-muted">json</span>
          </div>
          <textarea class="playground-textarea" id="pg-editor" spellcheck="false" placeholder="Pega o escribe JSON aqui...">${escapeHtml(pg.defaultCode || '{}')}</textarea>
        </div>
        <div class="playground-result-pane">
          <div class="playground-pane-header">
            <span id="pg-json-view-label">Resultado</span>
            <div class="flex gap-1">
              <button class="btn btn-outline btn-sm" id="pg-json-expand" style="padding:2px 6px;font-size:11px;">Expandir</button>
              <button class="btn btn-outline btn-sm" id="pg-json-collapse" style="padding:2px 6px;font-size:11px;">Colapsar</button>
              <button class="btn btn-outline btn-sm" id="pg-json-copy-result" style="padding:2px 6px;font-size:11px;">Copiar</button>
            </div>
          </div>
          <div class="playground-result-output" id="pg-json-output"></div>
        </div>
      </div>
      <div class="pg-json-tabs-bottom hidden" id="pg-json-tabs">
        <button class="pg-json-tab active" data-view="result">Resultado</button>
        <button class="pg-json-tab" data-view="diff">Diff</button>
        <button class="pg-json-tab" data-view="convert">Convertir</button>
      </div>
      <div class="pg-json-diff-panel hidden" id="pg-json-diff-panel">
        <textarea class="playground-textarea" id="pg-json-diff-input" style="height:100px;" placeholder="Segundo JSON para comparar..."></textarea>
        <div class="pg-json-diff-output" id="pg-json-diff-output"></div>
      </div>
      <div class="pg-json-convert-panel hidden" id="pg-json-convert-panel">
        <div class="flex gap-2 mb-3">
          <button class="btn btn-outline btn-sm" data-fmt="yaml">JSON → YAML</button>
          <button class="btn btn-outline btn-sm" data-fmt="xml">JSON → XML</button>
          <button class="btn btn-outline btn-sm" data-fmt="csv">JSON → CSV</button>
          <button class="btn btn-outline btn-sm" data-fmt="props">JSON → Props</button>
        </div>
        <pre class="playground-code-block" id="pg-json-convert-output"></pre>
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
  const output = document.getElementById('pg-json-output');
  const status = document.getElementById('pg-json-status');
  const viewLabel = document.getElementById('pg-json-view-label');
  const tabsEl = document.getElementById('pg-json-tabs');
  const diffPanel = document.getElementById('pg-json-diff-panel');
  const convertPanel = document.getElementById('pg-json-convert-panel');
  let currentView = 'result';
  let parsedData = null;
  let treeExpanded = true;

  function validate() {
    try {
      parsedData = JSON.parse(editor.value);
      status.className = 'pg-json-status pg-json-valid';
      status.textContent = 'JSON valido';
      return true;
    } catch (e) {
      status.className = 'pg-json-status pg-json-invalid';
      status.textContent = `Error: ${e.message}`;
      parsedData = null;
      return false;
    }
  }

  function format() {
    if (!validate()) return;
    editor.value = JSON.stringify(parsedData, null, 2);
    renderResult();
  }

  function minify() {
    if (!validate()) return;
    editor.value = JSON.stringify(parsedData);
    renderResult();
  }

  function renderResult() {
    if (!validate()) { output.textContent = ''; return; }
    if (currentView === 'result') {
      output.innerHTML = renderTree(parsedData, 0);
    }
  }

  function renderTree(obj, depth, key) {
    if (obj === null) return `<span class="pg-json-null">null</span>`;
    if (typeof obj === 'boolean') return `<span class="pg-json-bool">${obj}</span>`;
    if (typeof obj === 'number') return `<span class="pg-json-num">${obj}</span>`;
    if (typeof obj === 'string') return `<span class="pg-json-str">"${escapeHtml(obj)}"</span>`;
    if (Array.isArray(obj)) {
      if (obj.length === 0) return `<span class="pg-json-bracket">[]</span>`;
      const id = 'tree_' + Math.random().toString(36).slice(2, 8);
      const items = obj.map((item, i) =>
        `<div class="pg-json-tree-item">${renderTree(item, depth + 1)}</div>`
      ).join('');
      return `<span class="pg-json-toggle" data-target="${id}">▼</span> <span class="pg-json-bracket">[</span><span class="pg-json-count">${obj.length} items</span><div class="pg-json-tree-children" id="${id}">${items}</div><span class="pg-json-bracket">]</span>`;
    }
    if (typeof obj === 'object') {
      const keys = Object.keys(obj);
      if (keys.length === 0) return `<span class="pg-json-bracket">{}</span>`;
      const id = 'tree_' + Math.random().toString(36).slice(2, 8);
      const items = keys.map(k =>
        `<div class="pg-json-tree-item"><span class="pg-json-key">"${escapeHtml(k)}"</span>: ${renderTree(obj[k], depth + 1, k)}</div>`
      ).join('');
      return `<span class="pg-json-toggle" data-target="${id}">▼</span> <span class="pg-json-bracket">{</span><span class="pg-json-count">${keys.length} keys</span><div class="pg-json-tree-children" id="${id}">${items}</div><span class="pg-json-bracket">}</span>`;
    }
    return String(obj);
  }

  function showStats() {
    if (!validate()) return;
    const stats = computeStats(parsedData);
    currentView = 'stats';
    viewLabel.textContent = 'Estadisticas';
    output.innerHTML = `
      <div class="pg-json-stats-grid">
        <div class="pg-json-stat"><span class="pg-json-stat-val">${stats.type}</span><span class="pg-json-stat-lbl">Tipo raiz</span></div>
        <div class="pg-json-stat"><span class="pg-json-stat-val">${stats.totalKeys}</span><span class="pg-json-stat-lbl">Total keys</span></div>
        <div class="pg-json-stat"><span class="pg-json-stat-val">${stats.totalValues}</span><span class="pg-json-stat-lbl">Total valores</span></div>
        <div class="pg-json-stat"><span class="pg-json-stat-val">${stats.maxDepth}</span><span class="pg-json-stat-lbl">Profundidad max</span></div>
        <div class="pg-json-stat"><span class="pg-json-stat-val">${stats.strings}</span><span class="pg-json-stat-lbl">Strings</span></div>
        <div class="pg-json-stat"><span class="pg-json-stat-val">${stats.numbers}</span><span class="pg-json-stat-lbl">Numeros</span></div>
        <div class="pg-json-stat"><span class="pg-json-stat-val">${stats.booleans}</span><span class="pg-json-stat-lbl">Booleans</span></div>
        <div class="pg-json-stat"><span class="pg-json-stat-val">${stats.nulls}</span><span class="pg-json-stat-lbl">Nulls</span></div>
        <div class="pg-json-stat"><span class="pg-json-stat-val">${stats.arrays}</span><span class="pg-json-stat-lbl">Arrays</span></div>
        <div class="pg-json-stat"><span class="pg-json-stat-val">${stats.objects}</span><span class="pg-json-stat-lbl">Objetos</span></div>
        <div class="pg-json-stat"><span class="pg-json-stat-val">${stats.size}</span><span class="pg-json-stat-lbl">Tamano (chars)</span></div>
      </div>
    `;
  }

  function computeStats(obj, depth = 0) {
    const s = { type: Array.isArray(obj) ? 'array' : typeof obj, totalKeys: 0, totalValues: 0, maxDepth: depth, strings: 0, numbers: 0, booleans: 0, nulls: 0, arrays: 0, objects: 0, size: 0 };
    if (obj === null) { s.nulls++; s.totalValues++; return s; }
    if (typeof obj === 'string') { s.strings++; s.totalValues++; return s; }
    if (typeof obj === 'number') { s.numbers++; s.totalValues++; return s; }
    if (typeof obj === 'boolean') { s.booleans++; s.totalValues++; return s; }
    if (Array.isArray(obj)) { s.arrays++; obj.forEach(item => { const c = computeStats(item, depth + 1); mergeStats(s, c); }); return s; }
    if (typeof obj === 'object') {
      s.objects++;
      const keys = Object.keys(obj);
      s.totalKeys += keys.length;
      keys.forEach(k => { s.totalKeys++; const c = computeStats(obj[k], depth + 1); mergeStats(s, c); });
      return s;
    }
    return s;
  }

  function mergeStats(a, b) {
    a.totalKeys += b.totalKeys; a.totalValues += b.totalValues;
    if (b.maxDepth > a.maxDepth) a.maxDepth = b.maxDepth;
    a.strings += b.strings; a.numbers += b.numbers; a.booleans += b.booleans;
    a.nulls += b.nulls; a.arrays += b.arrays; a.objects += b.objects;
  }

  function computeSize(obj) { return JSON.stringify(obj).length; }

  function runDiff() {
    if (!validate()) return;
    const text2 = document.getElementById('pg-json-diff-input').value;
    try {
      const data2 = JSON.parse(text2);
      const diffs = diffJson(parsedData, data2);
      const diffOutput = document.getElementById('pg-json-diff-output');
      if (diffs.length === 0) { diffOutput.innerHTML = '<div class="pg-json-diff-same">Los JSON son identicos</div>'; return; }
      diffOutput.innerHTML = diffs.map(d => {
        const cls = d.type === 'added' ? 'pg-json-diff-add' : d.type === 'removed' ? 'pg-json-diff-del' : 'pg-json-diff-same';
        return `<div class="${cls}">${d.type === 'added' ? '+ ' : d.type === 'removed' ? '- ' : '  '}${escapeHtml(d.line)}</div>`;
      }).join('');
    } catch (e) {
      document.getElementById('pg-json-diff-output').innerHTML = `<div class="pg-json-diff-error">Error en el segundo JSON: ${escapeHtml(e.message)}</div>`;
    }
  }

  function diffJson(a, b, path = '') {
    const aStr = JSON.stringify(a, null, 2).split('\n');
    const bStr = JSON.stringify(b, null, 2).split('\n');
    const result = [];
    const maxLen = Math.max(aStr.length, bStr.length);
    for (let i = 0; i < maxLen; i++) {
      if (i >= aStr.length) result.push({ type: 'added', line: bStr[i] });
      else if (i >= bStr.length) result.push({ type: 'removed', line: aStr[i] });
      else if (aStr[i] !== bStr[i]) { result.push({ type: 'removed', line: aStr[i] }); result.push({ type: 'added', line: bStr[i] }); }
      else result.push({ type: 'same', line: aStr[i] });
    }
    return result;
  }

  function convertToYaml(obj, indent = 0) {
    const pad = '  '.repeat(indent);
    if (obj === null) return 'null';
    if (typeof obj === 'boolean' || typeof obj === 'number') return String(obj);
    if (typeof obj === 'string') return obj.includes(':') || obj.includes('#') || obj.includes('\n') ? `"${obj.replace(/"/g, '\\"')}"` : obj;
    if (Array.isArray(obj)) {
      if (obj.length === 0) return '[]';
      return obj.map(item => {
        const val = convertToYaml(item, indent + 1);
        if (typeof item === 'object' && item !== null) return `\n${pad}- ${val.trimStart()}`;
        return `\n${pad}- ${val}`;
      }).join('');
    }
    if (typeof obj === 'object') {
      const keys = Object.keys(obj);
      if (keys.length === 0) return '{}';
      return keys.map(k => {
        const val = convertToYaml(obj[k], indent + 1);
        if (typeof obj[k] === 'object' && obj[k] !== null && !Array.isArray(obj[k]) && Object.keys(obj[k]).length > 0) return `${pad}${k}:\n${val}`;
        if (Array.isArray(obj[k]) && obj[k].length > 0) return `${pad}${k}:${val}`;
        return `${pad}${k}: ${val}`;
      }).join('\n');
    }
    return String(obj);
  }

  function convertToXml(obj, rootName = 'root') {
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += objToXml(obj, rootName, 0);
    return xml;
  }

  function objToXml(obj, name, indent) {
    const pad = '  '.repeat(indent);
    if (obj === null) return `${pad}<${name}/>\n`;
    if (typeof obj !== 'object') return `${pad}<${name}>${escapeHtml(String(obj))}</${name}>\n`;
    if (Array.isArray(obj)) return obj.map(item => objToXml(item, name, indent)).join('');
    let xml = `${pad}<${name}>\n`;
    Object.keys(obj).forEach(k => { xml += objToXml(obj[k], k, indent + 1); });
    xml += `${pad}</${name}>\n`;
    return xml;
  }

  function convertToCsv(obj) {
    if (!Array.isArray(obj)) obj = [obj];
    if (obj.length === 0) return '';
    const headers = [...new Set(obj.flatMap(o => Object.keys(o)))];
    const rows = [headers.join(',')];
    obj.forEach(item => {
      rows.push(headers.map(h => {
        const val = item[h];
        if (val === null || val === undefined) return '';
        const str = typeof val === 'object' ? JSON.stringify(val) : String(val);
        return str.includes(',') || str.includes('"') || str.includes('\n') ? `"${str.replace(/"/g, '""')}"` : str;
      }).join(','));
    });
    return rows.join('\n');
  }

  function convertToProps(obj, prefix = '') {
    let result = '';
    if (typeof obj === 'object' && obj !== null && !Array.isArray(obj)) {
      Object.keys(obj).forEach(k => { result += convertToProps(obj[k], prefix ? `${prefix}.${k}` : k) + '\n'; });
    } else if (Array.isArray(obj)) {
      obj.forEach((item, i) => { result += convertToProps(item, `${prefix}[${i}]`) + '\n'; });
    } else {
      result = `${prefix} = ${obj}`;
    }
    return result.trim();
  }

  document.getElementById('pg-json-validate').addEventListener('click', () => { validate(); if (parsedData) { currentView = 'result'; renderResult(); } });
  document.getElementById('pg-json-format').addEventListener('click', format);
  document.getElementById('pg-json-minify').addEventListener('click', minify);
  document.getElementById('pg-json-tree').addEventListener('click', () => { currentView = 'result'; viewLabel.textContent = 'Arbol'; tabsEl.classList.remove('hidden'); renderResult(); });
  document.getElementById('pg-json-stats').addEventListener('click', showStats);

  document.getElementById('pg-json-expand').addEventListener('click', () => {
    output.querySelectorAll('.pg-json-tree-children').forEach(el => el.style.display = '');
    output.querySelectorAll('.pg-json-toggle').forEach(el => el.textContent = '▼');
  });
  document.getElementById('pg-json-collapse').addEventListener('click', () => {
    output.querySelectorAll('.pg-json-tree-children').forEach(el => el.style.display = 'none');
    output.querySelectorAll('.pg-json-toggle').forEach(el => el.textContent = '▶');
  });

  output.addEventListener('click', (e) => {
    const toggle = e.target.closest('.pg-json-toggle');
    if (!toggle) return;
    const target = document.getElementById(toggle.dataset.target);
    if (!target) return;
    const hidden = target.style.display === 'none';
    target.style.display = hidden ? '' : 'none';
    toggle.textContent = hidden ? '▼' : '▶';
  });

  document.querySelectorAll('#pg-json-tabs .pg-json-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#pg-json-tabs .pg-json-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const view = tab.dataset.view;
      diffPanel.classList.toggle('hidden', view !== 'diff');
      convertPanel.classList.toggle('hidden', view !== 'convert');
      output.parentElement.parentElement.style.display = view === 'result' ? '' : 'none';
      if (view === 'diff') runDiff();
    });
  });

  document.querySelector('#pg-json-diff-input').addEventListener('input', runDiff);

  convertPanel.querySelectorAll('[data-fmt]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!validate()) return;
      const fmt = btn.dataset.fmt;
      const convOut = document.getElementById('pg-json-convert-output');
      try {
        if (fmt === 'yaml') convOut.textContent = convertToYaml(parsedData);
        else if (fmt === 'xml') convOut.textContent = convertToXml(parsedData);
        else if (fmt === 'csv') convOut.textContent = convertToCsv(parsedData);
        else if (fmt === 'props') convOut.textContent = convertToProps(parsedData);
      } catch (e) { convOut.textContent = 'Error: ' + e.message; }
    });
  });

  document.getElementById('pg-json-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(editor.value); if (window.showToast) window.showToast('JSON copiado', 'success'); } catch {}
  });
  document.getElementById('pg-json-copy-result').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(output.textContent); if (window.showToast) window.showToast('Resultado copiado', 'success'); } catch {}
  });
  document.getElementById('pg-json-download').addEventListener('click', () => {
    const blob = new Blob([editor.value], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'data.json';
    a.click();
  });

  editor.addEventListener('input', () => {
    try { localStorage.setItem(`pg-${pg.slug}`, editor.value); } catch {}
  });

  const saved = localStorage.getItem(`pg-${pg.slug}`);
  if (saved) editor.value = saved;

  editor.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); validate(); renderResult(); }
  });

  tabsEl.classList.remove('hidden');
  renderResult();
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
