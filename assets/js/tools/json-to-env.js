/** json-to-env.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">JSON to Environment Variables</h1>
      <p>Convierte configuración JSON a variables de entorno (.env).</p>
    </header>
    <div class="glass-panel p-6 mb-4">
      <div class="form-group mb-4">
        <label class="form-label">JSON de entrada</label>
        <textarea id="je-input" class="form-control" rows="10" placeholder='{\n  "DB_HOST": "localhost",\n  "DB_PORT": 5432,\n  "API_KEY": "abc123"\n}' style="font-family:var(--font-family-mono);font-size:13px;"></textarea>
      </div>
      <div class="grid gap-4 lg:grid-cols-2 mb-4">
        <div class="form-group">
          <label class="form-label">Prefijo (opcional)</label>
          <input id="je-prefix" type="text" class="form-control" placeholder="APP_" style="font-family:var(--font-family-mono);font-size:13px;">
        </div>
        <div class="form-group" style="display:flex;align-items:flex-end;">
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:13px;">
            <input id="je-flatten" type="checkbox" checked> Aplanar objetos anidados (usa . como separador)
          </label>
        </div>
      </div>
      <div class="flex gap-2 mb-4">
        <button id="je-convert" class="btn btn-primary ripple">Convertir</button>
        <button id="je-validate" class="btn btn-secondary ripple">Validar JSON</button>
        <button id="je-clear" class="btn btn-outline ripple">Limpiar</button>
      </div>
      <div id="je-validation" class="mb-4" style="display:none;"></div>
    </div>
    <div class="glass-panel p-6 mb-4" id="je-output-panel" style="display:none;">
      <div class="flex justify-between" style="align-items:center;margin-bottom:12px;">
        <h3 style="font-size:0.9rem;">OUTPUT .ENV</h3>
        <div class="flex gap-2">
          <button id="je-copy" class="btn btn-sm btn-outline ripple">Copiar</button>
          <button id="je-download" class="btn btn-sm btn-outline ripple">Descargar .env</button>
        </div>
      </div>
      <pre id="je-output" style="font-family:var(--font-family-mono);font-size:12px;background:rgba(0,0,0,0.3);padding:12px;border-radius:6px;white-space:pre-wrap;min-height:40px;overflow:auto;"></pre>
    </div>
    <div class="glass-panel p-6" id="je-table-panel" style="display:none;">
      <h3 style="font-size:0.9rem;" class="mb-3">VARIABLES PARSEADAS</h3>
      <div id="je-table" style="font-size:13px;overflow-x:auto;"></div>
    </div>`;

  const inputEl = document.getElementById('je-input');
  const prefixEl = document.getElementById('je-prefix');
  const flattenEl = document.getElementById('je-flatten');
  const convertBtn = document.getElementById('je-convert');
  const validateBtn = document.getElementById('je-validate');
  const clearBtn = document.getElementById('je-clear');
  const validationEl = document.getElementById('je-validation');
  const outputPanel = document.getElementById('je-output-panel');
  const outputEl = document.getElementById('je-output');
  const tablePanel = document.getElementById('je-table-panel');
  const tableEl = document.getElementById('je-table');
  const copyBtn = document.getElementById('je-copy');
  const downloadBtn = document.getElementById('je-download');

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function flattenObj(obj, prefix, sep) {
    const result = {};
    for (const key in obj) {
      if (!obj.hasOwnProperty(key)) continue;
      const fullKey = prefix ? prefix + sep + key : key;
      const val = obj[key];
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        Object.assign(result, flattenObj(val, fullKey, sep));
      } else if (Array.isArray(val)) {
        val.forEach(function (item, idx) {
          if (item && typeof item === 'object') {
            Object.assign(result, flattenObj(item, fullKey + sep + idx, sep));
          } else {
            result[fullKey + sep + idx] = item;
          }
        });
      } else {
        result[fullKey] = val;
      }
    }
    return result;
  }

  function toEnv(obj, prefix) {
    const lines = [];
    for (const key in obj) {
      if (!obj.hasOwnProperty(key)) continue;
      const envKey = prefix ? prefix + key : key;
      let val = obj[key];
      if (val === null || val === undefined) val = '';
      else if (typeof val === 'string' && (val.includes('#') || val.includes(' ') || val.includes('"') || val.includes("'"))) {
        val = '"' + val.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
      }
      lines.push(envKey + '=' + val);
    }
    return lines.join('\n');
  }

  function doConvert() {
    const raw = inputEl.value.trim();
    if (!raw) {
      validationEl.style.display = 'block';
      validationEl.innerHTML = '<span style="color:#FCA5A5;font-size:13px;">Ingresa un JSON para convertir.</span>';
      return;
    }
    let obj;
    try { obj = JSON.parse(raw); } catch (e) {
      validationEl.style.display = 'block';
      validationEl.innerHTML = '<span style="color:#FCA5A5;font-size:13px;">JSON inválido: ' + esc(e.message) + '</span>';
      return;
    }
    validationEl.style.display = 'none';

    const prefix = prefixEl.value.trim();
    const doFlatten = flattenEl.checked;
    const envObj = doFlatten ? flattenObj(obj, '', '.') : obj;
    const envText = toEnv(envObj, prefix);

    outputPanel.style.display = 'block';
    outputEl.textContent = envText;

    const vars = [];
    for (const key in envObj) {
      if (!envObj.hasOwnProperty(key)) continue;
      vars.push({ key: prefix + key, value: String(envObj[key]) });
    }
    tablePanel.style.display = 'block';
    tableEl.innerHTML = `
      <div style="font-family:var(--font-family-mono);font-size:12px;">
        <div class="flex" style="padding:6px 0;border-bottom:2px solid rgba(255,255,255,0.1);font-weight:600;">
          <div style="flex:1;padding-right:8px;">VARIABLE</div>
          <div style="flex:1;">VALOR</div>
        </div>
        ${vars.map(function (v) {
          return '<div class="flex" style="padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.06);"><div style="flex:1;padding-right:8px;color:#A5B4FC;">' + esc(v.key) + '</div><div style="flex:1;word-break:break-all;">' + esc(v.value) + '</div></div>';
        }).join('')}
      </div>`;
  }

  convertBtn.addEventListener('click', doConvert);
  validateBtn.addEventListener('click', function () {
    const raw = inputEl.value.trim();
    if (!raw) {
      validationEl.style.display = 'block';
      validationEl.innerHTML = '<span style="color:var(--color-text-muted);font-size:13px;">Ingresa JSON para validar.</span>';
      return;
    }
    try {
      JSON.parse(raw);
      validationEl.style.display = 'block';
      validationEl.innerHTML = '<span style="color:#86EFAC;font-size:13px;">JSON válido.</span>';
    } catch (e) {
      validationEl.style.display = 'block';
      validationEl.innerHTML = '<span style="color:#FCA5A5;font-size:13px;">JSON inválido: ' + esc(e.message) + '</span>';
    }
  });

  clearBtn.addEventListener('click', function () {
    inputEl.value = '';
    prefixEl.value = '';
    validationEl.style.display = 'none';
    outputPanel.style.display = 'none';
    tablePanel.style.display = 'none';
  });

  copyBtn.addEventListener('click', function () {
    navigator.clipboard.writeText(outputEl.textContent);
  });

  downloadBtn.addEventListener('click', function () {
    const blob = new Blob([outputEl.textContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '.env';
    a.click();
    URL.revokeObjectURL(url);
  });

  console.log('JSON to Environment Variables initialized');
}