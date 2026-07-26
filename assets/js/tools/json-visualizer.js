/**
 * json-visualizer.js
 * Visualiza estructuras JSON como árbol interactivo.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">JSON Visualizer</h1><p>Visualiza estructuras JSON como árbol interactivo.</p></header>
    <div class="glass-panel p-6">
      <div class="form-group mb-4">
        <label class="form-label">JSON de Entrada</label>
        <textarea id="jv-input" class="form-control" rows="6" style="font-family:var(--font-family-mono);font-size:13px;" placeholder='Pega tu JSON aquí...&#10;{&#10;  "nombre": "Technology Stack",&#10;  "herramientas": ["JSON", "CSS", "HTML"]&#10;}'></textarea>
      </div>
      <div class="flex gap-2 mb-4">
        <button id="jv-render" class="btn btn-primary">Visualizar</button>
        <button id="jv-expand" class="btn btn-outline">Expandir todo</button>
        <button id="jv-collapse" class="btn btn-outline">Contraer todo</button>
        <button id="jv-copy" class="btn btn-outline">Copiar JSON</button>
      </div>
      <div id="jv-error" style="display:none;color:var(--color-error);margin-bottom:12px;font-size:13px;"></div>
      <div id="jv-tree" class="glass-panel p-4" style="min-height:100px;max-height:60vh;overflow:auto;font-family:var(--font-family-mono);font-size:13px;"></div>
    </div>`;

  const typeColors = {
    string: '#4ade80',
    number: '#60a5fa',
    boolean: '#c084fc',
    null: '#f87171',
    object: '#facc15',
    array: '#fb923c',
  };

  function escapeHtml(s) {
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  function buildTree(data, key, depth, isLast, path) {
    const type = data === null ? 'null' : Array.isArray(data) ? 'array' : typeof data;
    const indent = '  '.repeat(depth);
    const comma = isLast ? '' : ',';
    let html = '';

    if (type === 'object' || type === 'array') {
      const entries = type === 'array' ? data.map((v, i) => [i, v]) : Object.entries(data);
      const openBrace = type === 'array' ? '[' : '{';
      const closeBrace = type === 'array' ? ']' : '}';
      const id = 'node_' + Math.random().toString(36).slice(2, 10);

      if (key !== null) {
        html += `<div style="padding-left:${depth * 16}px;"><span class="jv-toggle" data-target="${id}" style="cursor:pointer;user-select:none;color:#facc15;">▼</span> <span style="color:#60a5fa;">"${escapeHtml(String(key))}"</span>: <span style="color:var(--color-text-muted);">${openBrace}</span> <span style="color:var(--color-text-muted);font-size:11px;">${type === 'array' ? data.length + ' ítems' : entries.length + ' claves'}</span></div>`;
      } else {
        html += `<div style="padding-left:${depth * 16}px;"><span class="jv-toggle" data-target="${id}" style="cursor:pointer;user-select:none;color:#facc15;">▼</span> <span style="color:var(--color-text-muted);">${openBrace}</span> <span style="color:var(--color-text-muted);font-size:11px;">${type === 'array' ? data.length + ' ítems' : entries.length + ' claves'}</span></div>`;
      }

      html += `<div id="${id}" data-depth="${depth}">`;
      entries.forEach(([k, v], i) => {
        const childType = v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v;
        if (childType === 'object' || childType === 'array') {
          html += buildTree(v, k, depth + 1, i === entries.length - 1, path + '.' + k);
        } else {
          const valueStr = childType === 'string' ? `"${escapeHtml(v)}"` : childType === 'null' ? 'null' : escapeHtml(String(v));
          const color = typeColors[childType] || '#fff';
          const childComma = i === entries.length - 1 ? '' : ',';
          if (type === 'array') {
            html += `<div style="padding-left:${(depth + 1) * 16}px;"><span style="color:var(--color-text-muted);">[${k}]</span> <span style="color:${color};">${valueStr}</span><span style="color:var(--color-text-muted);">${childComma}</span></div>`;
          } else {
            html += `<div style="padding-left:${(depth + 1) * 16}px;"><span style="color:#60a5fa;">"${escapeHtml(String(k))}"</span>: <span style="color:${color};">${valueStr}</span><span style="color:var(--color-text-muted);">${childComma}</span></div>`;
          }
        }
      });
      html += `</div>`;
      html += `<div style="padding-left:${depth * 16}px;"><span style="color:var(--color-text-muted);">${closeBrace}</span><span style="color:var(--color-text-muted);">${comma}</span></div>`;
    } else {
      const valueStr = type === 'string' ? `"${escapeHtml(data)}"` : type === 'null' ? 'null' : escapeHtml(String(data));
      const color = typeColors[type] || '#fff';
      if (key !== null) {
        html += `<div style="padding-left:${depth * 16}px;"><span style="color:#60a5fa;">"${escapeHtml(String(key))}"</span>: <span style="color:${color};cursor:pointer;" title="Click para copiar" onclick="jvCopyValue('${escapeHtml(String(data)).replace(/'/g, "\\'")}')">${valueStr}</span><span style="color:var(--color-text-muted);">${comma}</span></div>`;
      } else {
        html += `<div style="padding-left:${depth * 16}px;"><span style="color:${color};cursor:pointer;" title="Click para copiar" onclick="jvCopyValue('${escapeHtml(String(data)).replace(/'/g, "\\'")}')">${valueStr}</span><span style="color:var(--color-text-muted);">${comma}</span></div>`;
      }
    }
    return html;
  }

  window.jvCopyValue = (val) => {
    navigator.clipboard.writeText(val.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'));
  };

  function render() {
    const raw = document.getElementById('jv-input').value.trim();
    const tree = document.getElementById('jv-tree');
    const error = document.getElementById('jv-error');
    if (!raw) { tree.innerHTML = ''; error.style.display = 'none'; return; }
    try {
      const data = JSON.parse(raw);
      error.style.display = 'none';
      tree.innerHTML = buildTree(data, null, 0, true, '$');
    } catch (e) {
      tree.innerHTML = '';
      error.textContent = `Error de JSON: ${e.message}`;
      error.style.display = 'block';
    }
  }

  document.getElementById('jv-tree').addEventListener('click', (e) => {
    const toggle = e.target.closest('.jv-toggle');
    if (!toggle) return;
    const targetId = toggle.dataset.target;
    const el = document.getElementById(targetId);
    if (!el) return;
    if (el.style.display === 'none') {
      el.style.display = 'block';
      toggle.textContent = '▼';
    } else {
      el.style.display = 'none';
      toggle.textContent = '▶';
    }
  });

  document.getElementById('jv-render').addEventListener('click', render);
  document.getElementById('jv-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) render();
  });

  document.getElementById('jv-expand').addEventListener('click', () => {
    document.querySelectorAll('#jv-tree [id^="node_"]').forEach(el => el.style.display = 'block');
    document.querySelectorAll('.jv-toggle').forEach(el => el.textContent = '▼');
  });

  document.getElementById('jv-collapse').addEventListener('click', () => {
    document.querySelectorAll('#jv-tree [id^="node_"]').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.jv-toggle').forEach(el => el.textContent = '▶');
  });

  document.getElementById('jv-copy').addEventListener('click', async () => {
    const v = document.getElementById('jv-input').value.trim();
    if (v) await navigator.clipboard.writeText(v);
  });

  console.log('JSON Visualizer initialized');
}
