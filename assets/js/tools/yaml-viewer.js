/**
 * yaml-viewer.js
 * Visualiza y valida archivos YAML de forma clara.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">YAML Viewer</h1><p>Visualiza y valida archivos YAML de forma clara.</p></header>
    <div class="glass-panel p-6">
      <div class="form-group mb-4">
        <label class="form-label">YAML de Entrada</label>
        <textarea id="yaml-input" class="form-control" rows="8" style="font-family:var(--font-family-mono);font-size:13px;" placeholder="Pega tu YAML aquí...&#10;&#10;Ejemplo:&#10;servidor:&#10;  nombre: mi-app&#10;  puerto: 8080&#10;  debug: true&#10;baseDatos:&#10;  host: localhost&#10;  puerto: 5432&#10;  usuarios:&#10;    - admin&#10;    - editor&#10;    - viewer"></textarea>
      </div>
      <div class="flex gap-2 mb-4">
        <button id="yaml-render" class="btn btn-primary">Parsear y Visualizar</button>
        <button id="yaml-expand" class="btn btn-outline">Expandir todo</button>
        <button id="yaml-collapse" class="btn btn-outline">Contraer todo</button>
        <button id="yaml-copy" class="btn btn-outline">Copiar YAML</button>
        <button id="yaml-json" class="btn btn-outline">Copiar como JSON</button>
      </div>
      <div id="yaml-error" style="display:none;color:var(--color-error);margin-bottom:12px;font-size:13px;padding:10px;border:1px solid rgba(239,68,68,0.3);border-radius:8px;background:rgba(239,68,68,0.05);"></div>
      <div class="grid gap-4 lg:grid-cols-2">
        <div>
          <label class="form-label">Líneas YAML</label>
          <div id="yaml-lines" class="glass-panel p-4" style="min-height:200px;max-height:50vh;overflow:auto;font-family:var(--font-family-mono);font-size:13px;background:rgba(0,0,0,0.2);"></div>
        </div>
        <div>
          <label class="form-label">Árbol Parseado</label>
          <div id="yaml-tree" class="glass-panel p-4" style="min-height:200px;max-height:50vh;overflow:auto;font-family:var(--font-family-mono);font-size:13px;"></div>
        </div>
      </div>
    </div>`;

  const typeColors = {
    string: '#4ade80', number: '#60a5fa', boolean: '#c084fc',
    null: '#f87171', object: '#facc15', array: '#fb923c',
  };

  function parseYAML(yaml) {
    const lines = yaml.split('\n');
    const result = {};
    const stack = [{ obj: result, indent: -1 }];
    let currentLine = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      currentLine = i + 1;
      if (/^\s*$/.test(line) || /^\s*#/.test(line)) continue;

      const indent = line.search(/\S/);
      const content = line.trim();

      while (stack.length > 1 && stack[stack.length - 1].indent >= indent) {
        stack.pop();
      }
      const parent = stack[stack.length - 1].obj;

      if (/^-\s+(.*)/.test(content)) {
        const match = content.match(/^-\s+(.*)/);
        const val = match[1].trim();
        const lastKey = Object.keys(parent).pop();
        if (!Array.isArray(parent[lastKey])) {
          parent[lastKey] = [];
        }
        parent[lastKey].push(parseYAMLValue(val));
      } else if (content.includes(':')) {
        const colonIdx = content.indexOf(':');
        const key = content.slice(0, colonIdx).trim();
        const val = content.slice(colonIdx + 1).trim();

        if (val === '' || val === '|' || val === '>') {
          parent[key] = {};
          stack.push({ obj: parent[key], indent: indent });
        } else {
          parent[key] = parseYAMLValue(val);
        }
      }
    }
    return result;
  }

  function parseYAMLValue(val) {
    if (val === 'null' || val === '~') return null;
    if (val === 'true') return true;
    if (val === 'false') return false;
    if (/^-?\d+$/.test(val)) return parseInt(val, 10);
    if (/^-?\d+\.\d+$/.test(val)) return parseFloat(val);
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      return val.slice(1, -1);
    }
    if (/^-?\d{4}-\d{2}-\d{2}/.test(val)) return val;
    return val;
  }

  let parsedData = null;

  function buildTree(data, key, depth, isLast) {
    const type = data === null ? 'null' : Array.isArray(data) ? 'array' : typeof data;
    const indent = depth * 16;
    let html = '';

    if (type === 'object' || type === 'array') {
      const entries = type === 'array' ? data.map((v, i) => [i, v]) : Object.entries(data);
      const id = 'ynode_' + Math.random().toString(36).slice(2, 10);
      const openBrace = type === 'array' ? '[' : '{';
      const closeBrace = type === 'array' ? ']' : '}';
      const label = key !== null ? `"${esc(String(key))}": ` : '';

      html += `<div style="padding-left:${indent}px;"><span class="yaml-toggle" data-target="${id}" style="cursor:pointer;user-select:none;color:#facc15;">▼</span> ${label}<span style="color:var(--color-text-muted);">${openBrace}</span> <span style="color:var(--color-text-muted);font-size:11px;">${type === 'array' ? entries.length + ' ítems' : entries.length + ' claves'}</span></div>`;
      html += `<div id="${id}">`;
      entries.forEach(([k, v], i) => {
        const childType = v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v;
        if (childType === 'object' || childType === 'array') {
          html += buildTree(v, k, depth + 1, i === entries.length - 1);
        } else {
          const valStr = childType === 'string' ? `"${esc(v)}"` : childType === 'null' ? 'null' : esc(String(v));
          const color = typeColors[childType] || '#fff';
          const comma = i === entries.length - 1 ? '' : ',';
          const kLabel = type === 'array' ? `[${k}]` : `"${esc(String(k))}"`;
          html += `<div style="padding-left:${indent + 16}px;"><span style="color:${type === 'array' ? 'var(--color-text-muted)' : '#60a5fa'};">${kLabel}</span>: <span style="color:${color};">${valStr}</span><span style="color:var(--color-text-muted);">${comma}</span></div>`;
        }
      });
      html += `</div>`;
      html += `<div style="padding-left:${indent}px;"><span style="color:var(--color-text-muted);">${closeBrace}</span><span style="color:var(--color-text-muted);">${isLast ? '' : ','}</span></div>`;
    } else {
      const valStr = type === 'string' ? `"${esc(data)}"` : type === 'null' ? 'null' : esc(String(data));
      const color = typeColors[type] || '#fff';
      if (key !== null) {
        html += `<div style="padding-left:${indent}px;"><span style="color:#60a5fa;">"${esc(String(key))}"</span>: <span style="color:${color};">${valStr}</span><span style="color:var(--color-text-muted);">${isLast ? '' : ','}</span></div>`;
      } else {
        html += `<div style="padding-left:${indent}px;"><span style="color:${color};">${valStr}</span></div>`;
      }
    }
    return html;
  }

  function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  function renderLines(yaml) {
    const linesEl = document.getElementById('yaml-lines');
    const lines = yaml.split('\n');
    linesEl.innerHTML = lines.map((l, i) => {
      const num = String(i + 1).padStart(3, ' ');
      return `<div style="white-space:pre;"><span style="color:var(--color-text-muted);margin-right:12px;display:inline-block;min-width:30px;text-align:right;user-select:none;">${num}</span>${esc(l)}</div>`;
    }).join('');
  }

  function renderTree() {
    const raw = document.getElementById('yaml-input').value;
    const tree = document.getElementById('yaml-tree');
    const error = document.getElementById('yaml-error');
    const lines = document.getElementById('yaml-lines');

    if (!raw.trim()) {
      tree.innerHTML = '';
      lines.innerHTML = '';
      error.style.display = 'none';
      parsedData = null;
      return;
    }

    renderLines(raw);

    try {
      parsedData = parseYAML(raw);
      error.style.display = 'none';
      tree.innerHTML = buildTree(parsedData, null, 0, true);
    } catch (e) {
      tree.innerHTML = '';
      error.textContent = `Error de YAML en línea ${currentLine || '?'}: ${e.message}`;
      error.style.display = 'block';
      parsedData = null;
    }
  }

  document.getElementById('yaml-tree').addEventListener('click', (e) => {
    const toggle = e.target.closest('.yaml-toggle');
    if (!toggle) return;
    const el = document.getElementById(toggle.dataset.target);
    if (!el) return;
    if (el.style.display === 'none') {
      el.style.display = 'block';
      toggle.textContent = '▼';
    } else {
      el.style.display = 'none';
      toggle.textContent = '▶';
    }
  });

  document.getElementById('yaml-render').addEventListener('click', renderTree);
  document.getElementById('yaml-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) renderTree();
  });

  document.getElementById('yaml-expand').addEventListener('click', () => {
    document.querySelectorAll('#yaml-tree [id^="ynode_"]').forEach(el => el.style.display = 'block');
    document.querySelectorAll('.yaml-toggle').forEach(el => el.textContent = '▼');
  });

  document.getElementById('yaml-collapse').addEventListener('click', () => {
    document.querySelectorAll('#yaml-tree [id^="ynode_"]').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.yaml-toggle').forEach(el => el.textContent = '▶');
  });

  document.getElementById('yaml-copy').addEventListener('click', async () => {
    const v = document.getElementById('yaml-input').value;
    if (v) await navigator.clipboard.writeText(v);
  });

  document.getElementById('yaml-json').addEventListener('click', async () => {
    if (parsedData) {
      await navigator.clipboard.writeText(JSON.stringify(parsedData, null, 2));
    }
  });

  console.log('YAML Viewer initialized');
}
