/** json-to-yaml.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8 flex justify-between items-end">
      <div>
        <h1 class="text-gradient mb-2">JSON to YAML</h1>
        <p class="mb-0">Convierte JSON a formato YAML de forma instantánea.</p>
      </div>
      <div class="flex gap-2">
        <button id="btn-convert" class="btn btn-primary ripple">Convertir →</button>
        <button id="btn-swap" class="btn btn-outline ripple">Intercambiar</button>
      </div>
    </header>
    <div class="grid gap-6 lg:grid-cols-2" style="min-height:50vh;">
      <div class="glass-panel p-6 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">JSON de Entrada</label>
          <button id="btn-clear" class="btn btn-sm btn-outline" style="border:none;">Limpiar</button>
        </div>
        <textarea id="json-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" rows="14" placeholder='{"clave": "valor", "lista": [1,2,3]}'></textarea>
      </div>
      <div class="glass-panel p-6 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">Salida YAML</label>
          <button id="btn-copy" class="btn btn-sm btn-secondary">Copiar</button>
        </div>
        <textarea id="yaml-output" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" rows="14" readonly></textarea>
      </div>
    </div>`;

  const input = document.getElementById('json-input');
  const output = document.getElementById('yaml-output');
  const btnConvert = document.getElementById('btn-convert');
  const btnSwap = document.getElementById('btn-swap');
  const btnClear = document.getElementById('btn-clear');
  const btnCopy = document.getElementById('btn-copy');

  function jsonToYaml(obj, indent) {
    indent = indent || 0;
    const pad = '  '.repeat(indent);
    if (obj === null) return 'null';
    if (typeof obj === 'boolean') return obj.toString();
    if (typeof obj === 'number') return obj.toString();
    if (typeof obj === 'string') {
      if (obj.includes('\n') || obj.includes(':') || obj.includes('#') ||
          obj.startsWith(' ') || obj.endsWith(' ') || obj === '' ||
          obj === 'true' || obj === 'false' || obj === 'null' ||
          /^[\d.e+-]+$/i.test(obj)) {
        return JSON.stringify(obj);
      }
      return obj;
    }
    if (Array.isArray(obj)) {
      if (obj.length === 0) return '[]';
      const lines = obj.map(item => {
        const val = jsonToYaml(item, indent + 1);
        if (typeof item === 'object' && item !== null && !Array.isArray(item) && Object.keys(item).length > 0) {
          return pad + '-\n' + val.split('\n').filter(l => l.trim()).map(l => pad + '  ' + l.trim()).join('\n');
        }
        if (typeof item === 'object' && item !== null && Array.isArray(item) && item.length > 0) {
          return pad + '-\n' + val.split('\n').filter(l => l.trim()).map(l => pad + '  ' + l.trim()).join('\n');
        }
        return pad + '- ' + val;
      });
      return lines.join('\n');
    }
    if (typeof obj === 'object') {
      const keys = Object.keys(obj);
      if (keys.length === 0) return '{}';
      const lines = keys.map(key => {
        const val = obj[key];
        if (typeof val === 'object' && val !== null && ((typeof val === 'object' && Object.keys(val).length > 0) || (Array.isArray(val) && val.length > 0))) {
          return pad + key + ':\n' + jsonToYaml(val, indent + 1);
        }
        return pad + key + ': ' + jsonToYaml(val, indent + 1);
      });
      return lines.join('\n');
    }
    return String(obj);
  }

  if (btnConvert) btnConvert.addEventListener('click', () => {
    const raw = input.value.trim();
    if (!raw) { output.value = ''; return; }
    try {
      const parsed = JSON.parse(raw);
      output.value = jsonToYaml(parsed, 0);
      input.classList.remove('is-invalid');
    } catch (e) {
      output.value = 'Error: ' + e.message;
      input.classList.add('is-invalid');
    }
  });

  if (btnSwap) btnSwap.addEventListener('click', () => {
    const tmp = input.value;
    input.value = output.value;
    output.value = tmp;
  });

  if (btnClear) btnClear.addEventListener('click', () => {
    input.value = '';
    output.value = '';
    input.classList.remove('is-invalid');
  });

  if (btnCopy) btnCopy.addEventListener('click', async () => {
    if (!output.value) return;
    await navigator.clipboard.writeText(output.value);
    btnCopy.textContent = '¡Copiado!';
    setTimeout(() => btnCopy.textContent = 'Copiar', 2000);
  });

  console.log('JSON to YAML initialized');
}
