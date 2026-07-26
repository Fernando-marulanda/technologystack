/** yaml-to-json.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8 flex justify-between items-end">
      <div>
        <h1 class="text-gradient mb-2">YAML to JSON</h1>
        <p class="mb-0">Transforma archivos YAML a JSON estructurado.</p>
      </div>
      <div class="flex gap-2">
        <button id="btn-convert-yj" class="btn btn-primary ripple">Convertir →</button>
        <label class="flex items-center gap-2 btn btn-sm btn-outline" style="cursor:pointer;">
          <input type="checkbox" id="chk-pretty"> Pretty Print
        </label>
      </div>
    </header>
    <div class="grid gap-6 lg:grid-cols-2" style="min-height:50vh;">
      <div class="glass-panel p-6 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">YAML de Entrada</label>
          <button id="btn-clear-yj" class="btn btn-sm btn-outline" style="border:none;">Limpiar</button>
        </div>
        <textarea id="yaml-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" rows="14" placeholder="clave: valor&#10;lista:&#10;  - uno&#10;  - dos"></textarea>
      </div>
      <div class="glass-panel p-6 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">Salida JSON</label>
          <button id="btn-copy-yj" class="btn btn-sm btn-secondary">Copiar</button>
        </div>
        <textarea id="json-output-yj" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" rows="14" readonly></textarea>
      </div>
    </div>`;

  const input = document.getElementById('yaml-input');
  const output = document.getElementById('json-output-yj');
  const btnConvert = document.getElementById('btn-convert-yj');
  const btnClear = document.getElementById('btn-clear-yj');
  const btnCopy = document.getElementById('btn-copy-yj');
  const chkPretty = document.getElementById('chk-pretty');

  function parseYaml(text) {
    const lines = text.split('\n');
    const root = {};
    const stack = [{ obj: root, indent: -1 }];
    const arrStack = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!line.trim() || line.trim().startsWith('#')) continue;
      const indent = line.search(/\S/);
      const content = line.trim();

      while (stack.length > 1 && stack[stack.length - 1].indent >= indent) {
        stack.pop();
        if (arrStack.length && arrStack[arrStack.length - 1] >= indent) arrStack.pop();
      }

      const parent = stack[stack.length - 1].obj;

      if (content.startsWith('- ')) {
        const val = content.substring(2).trim();
        let target;
        const lastKey = stack[stack.length - 1].lastKey;
        if (lastKey && !Array.isArray(parent[lastKey])) {
          parent[lastKey] = [];
        }
        target = parent[lastKey];
        const parsed = parseYamlValue(val);
        if (typeof parsed === 'object' && parsed !== null) {
          target.push(parsed);
          if (Object.keys(parsed).length > 0 || Array.isArray(parsed)) {
            stack.push({ obj: parsed, indent: indent + 2 });
            arrStack.push(indent);
          }
        } else {
          target.push(parsed);
        }
        continue;
      }

      if (content.includes(':')) {
        const colonIdx = content.indexOf(':');
        const key = content.substring(0, colonIdx).trim();
        const val = content.substring(colonIdx + 1).trim();

        stack[stack.length - 1].lastKey = key;

        if (val === '' || val === '|' || val === '>') {
          if (i + 1 < lines.length && lines[i + 1].search(/\S/) > indent) {
            const blockLines = [];
            let j = i + 1;
            while (j < lines.length && (lines[j].search(/\S/) > indent || !lines[j].trim())) {
              if (lines[j].trim()) blockLines.push(lines[j].trim());
              j++;
            }
            parent[key] = blockLines.join('\n');
            i = j - 1;
          } else {
            parent[key] = {};
            stack.push({ obj: parent[key], indent: indent });
          }
        } else if (val === '[]') {
          parent[key] = [];
        } else if (val === '{}') {
          parent[key] = {};
        } else if (val.startsWith('[') && val.endsWith(']')) {
          try {
            parent[key] = JSON.parse(val);
          } catch {
            parent[key] = val.split(',').map(s => parseYamlValue(s.trim()));
          }
        } else if (val.startsWith('{') && val.endsWith('}')) {
          try {
            parent[key] = JSON.parse(val);
          } catch {
            parent[key] = {};
          }
        } else {
          const parsed = parseYamlValue(val);
          if (typeof parsed === 'object' && parsed !== null) {
            parent[key] = parsed;
            stack.push({ obj: parsed, indent: indent });
          } else {
            parent[key] = parsed;
          }
        }
      }
    }
    return root;
  }

  function parseYamlValue(val) {
    if (val === 'null' || val === '~' || val === '') return null;
    if (val === 'true') return true;
    if (val === 'false') return false;
    if (/^-?\d+$/.test(val)) return parseInt(val, 10);
    if (/^-?\d+\.\d+$/.test(val)) return parseFloat(val);
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      return val.slice(1, -1);
    }
    if (val.includes(',') && !val.startsWith('[')) {
      return val.split(',').map(s => parseYamlValue(s.trim()));
    }
    if (val.startsWith('[') && val.endsWith(']')) {
      try { return JSON.parse(val); } catch { return val; }
    }
    return val;
  }

  if (btnConvert) btnConvert.addEventListener('click', () => {
    const raw = input.value.trim();
    if (!raw) { output.value = ''; return; }
    try {
      const parsed = parseYaml(raw);
      const pretty = chkPretty && chkPretty.checked;
      output.value = pretty ? JSON.stringify(parsed, null, 2) : JSON.stringify(parsed);
      input.classList.remove('is-invalid');
    } catch (e) {
      output.value = 'Error: ' + e.message;
      input.classList.add('is-invalid');
    }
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

  console.log('YAML to JSON initialized');
}
