/** json-path-finder.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient mb-2">JSONPath Finder</h1>
      <p class="mb-0">Encuentra datos en JSON usando expresiones JSONPath.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="grid gap-4 lg:grid-cols-2 mb-4">
        <div class="form-group">
          <label class="form-label">JSON de Entrada</label>
          <textarea id="jp-input" class="form-control" rows="12" style="font-family:var(--font-family-mono);font-size:13px;" placeholder='{"usuarios": [{"nombre": "Ana"}, {"nombre": "Luis"}]}'></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Expresión JSONPath</label>
          <input id="jp-query" type="text" class="form-control mb-4" placeholder="$.usuarios[*].nombre" style="font-family:var(--font-family-mono);font-size:13px;">
          <div class="flex gap-2 mb-4">
            <button class="btn btn-sm btn-outline" data-jp="$.key">$.key</button>
            <button class="btn btn-sm btn-outline" data-jp="$..key">$..key</button>
            <button class="btn btn-sm btn-outline" data-jp="$[*]">$[*]</button>
            <button class="btn btn-sm btn-outline" data-jp="$[0]">$[0]</button>
          </div>
          <button id="btn-jp-search" class="btn btn-primary w-full ripple">Buscar</button>
          <label class="form-label mt-4">Resultados <span id="jp-count" class="badge badge-primary"></span></label>
          <div id="jp-result" class="glass-panel p-4" style="font-family:var(--font-family-mono);font-size:13px;min-height:120px;max-height:300px;overflow:auto;white-space:pre-wrap;"></div>
        </div>
      </div>
    </div>`;

  const input = document.getElementById('jp-input');
  const queryInput = document.getElementById('jp-query');
  const btnSearch = document.getElementById('btn-jp-search');
  const resultEl = document.getElementById('jp-result');
  const countEl = document.getElementById('jp-count');

  document.querySelectorAll('[data-jp]').forEach(btn => {
    btn.addEventListener('click', () => {
      queryInput.value = btn.getAttribute('data-jp');
    });
  });

  function resolvePath(obj, path) {
    if (path === '$') return [obj];
    if (!path.startsWith('$')) return [];

    const segments = path.substring(1).split(/\.(?![^\[]*\])/);
    let current = [obj];

    for (const seg of segments) {
      const next = [];
      if (seg === '') continue;

      const matchArr = seg.match(/^\[(.+)\]$/);
      if (matchArr) {
        const inner = matchArr[1];
        if (inner === '*') {
          for (const item of current) {
            if (Array.isArray(item)) next.push(...item);
            else if (typeof item === 'object' && item !== null) next.push(...Object.values(item));
          }
        } else if (/^\d+$/.test(inner)) {
          const idx = parseInt(inner, 10);
          for (const item of current) {
            if (Array.isArray(item) && idx < item.length) next.push(item[idx]);
          }
        } else if (inner.includes(':')) {
          const [start, end] = inner.split(':').map(s => s.trim() ? parseInt(s) : undefined);
          for (const item of current) {
            if (Array.isArray(item)) {
              const s = start || 0;
              const e = end === undefined ? item.length : end;
              next.push(...item.slice(s, e));
            }
          }
        } else {
          for (const item of current) {
            if (typeof item === 'object' && item !== null && inner in item) next.push(item[inner]);
          }
        }
      } else {
        for (const item of current) {
          if (typeof item === 'object' && item !== null && seg in item) next.push(item[seg]);
        }
      }
      current = next;
    }
    return current;
  }

  function deepSearch(obj, key) {
    const results = [];
    if (typeof obj !== 'object' || obj === null) return results;
    if (Array.isArray(obj)) {
      for (const item of obj) results.push(...deepSearch(item, key));
    } else {
      if (key in obj) results.push(obj[key]);
      for (const val of Object.values(obj)) results.push(...deepSearch(val, key));
    }
    return results;
  }

  function search(obj, query) {
    if (query === '$') return [obj];

    if (query.startsWith('$..')) {
      const key = query.substring(3);
      return deepSearch(obj, key);
    }

    if (query.startsWith('$.')) {
      const rest = query.substring(2);
      if (rest.includes('[') && rest.includes('*]')) {
        const key = rest.split('[')[0];
        const target = key ? obj[key] : obj;
        if (typeof target === 'object' && target !== null) {
          return Array.isArray(target) ? target : Object.values(target);
        }
        return [];
      }
    }

    return resolvePath(obj, query);
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  if (btnSearch) btnSearch.addEventListener('click', () => {
    const raw = input.value.trim();
    const query = queryInput.value.trim();
    if (!raw || !query) {
      resultEl.innerHTML = '<span style="color:var(--color-text-muted);">Ingresa JSON y una expresión.</span>';
      countEl.textContent = '';
      return;
    }
    try {
      const obj = JSON.parse(raw);
      const matches = search(obj, query);
      countEl.textContent = matches.length + ' resultado(s)';
      if (matches.length === 0) {
        resultEl.innerHTML = '<span style="color:var(--color-text-muted);">Sin resultados.</span>';
      } else {
        resultEl.innerHTML = matches.map((m, i) =>
          '<div style="padding:4px 8px;' + (i % 2 === 0 ? 'background:rgba(255,255,255,0.03);' : '') + '">' + esc(JSON.stringify(m, null, 2)) + '</div>'
        ).join('');
      }
      input.classList.remove('is-invalid');
    } catch (e) {
      resultEl.innerHTML = '<span style="color:#FCA5A5;">Error: ' + esc(e.message) + '</span>';
      input.classList.add('is-invalid');
    }
  });

  console.log('JSONPath Finder initialized');
}
