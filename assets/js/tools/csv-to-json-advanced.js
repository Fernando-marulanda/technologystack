/** csv-to-json-advanced.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient mb-2">CSV to JSON Advanced</h1>
      <p class="mb-0">Convierte CSV a JSON con opciones de delimitador y encabezados personalizados.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="grid gap-4 lg:grid-cols-2 mb-4">
        <div class="form-group">
          <label class="form-label">CSV de Entrada</label>
          <textarea id="csv-adv-input" class="form-control" rows="12" style="font-family:var(--font-family-mono);font-size:13px;" placeholder="nombre,edad,ciudad&#10;Ana,30,Madrid&#10;Luis,25,Barcelona"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">JSON Resultado</label>
          <textarea id="csv-adv-output" class="form-control" rows="12" style="font-family:var(--font-family-mono);font-size:13px;background:rgba(0,0,0,0.2);" readonly></textarea>
        </div>
      </div>
      <div class="flex flex-wrap gap-4 mb-4 items-center">
        <div class="form-group mb-0">
          <label class="form-label">Delimitador</label>
          <select id="csv-adv-delim" class="form-control">
            <option value=",">Coma (,)</option>
            <option value=";">Punto y coma (;)</option>
            <option value="&#9;">Tabulador</option>
            <option value="|">Pipe (|)</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Encabezados</label>
          <label class="flex items-center gap-2" style="cursor:pointer;">
            <input type="checkbox" id="csv-adv-headers" checked> Primera fila como encabezados
          </label>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Formato</label>
          <label class="flex items-center gap-2" style="cursor:pointer;">
            <input type="checkbox" id="csv-adv-pretty" checked> Pretty print
          </label>
        </div>
      </div>
      <div class="flex gap-2">
        <button id="btn-csv-adv-convert" class="btn btn-primary ripple">Convertir →</button>
        <button id="btn-csv-adv-copy" class="btn btn-secondary ripple">Copiar</button>
        <button id="btn-csv-adv-clear" class="btn btn-outline ripple">Limpiar</button>
      </div>
    </div>`;

  const input = document.getElementById('csv-adv-input');
  const output = document.getElementById('csv-adv-output');
  const delimSelect = document.getElementById('csv-adv-delim');
  const chkHeaders = document.getElementById('csv-adv-headers');
  const chkPretty = document.getElementById('csv-adv-pretty');
  const btnConvert = document.getElementById('btn-csv-adv-convert');
  const btnCopy = document.getElementById('btn-csv-adv-copy');
  const btnClear = document.getElementById('btn-csv-adv-clear');

  function parseCSVLine(line, delim) {
    const result = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQuotes) {
        if (ch === '"' && line[i + 1] === '"') {
          current += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          current += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === delim) {
          result.push(current);
          current = '';
        } else {
          current += ch;
        }
      }
    }
    result.push(current);
    return result;
  }

  function convert() {
    const raw = input.value.trim();
    if (!raw) { output.value = ''; return; }

    const delim = delimSelect.value === '\t' ? '\t' : delimSelect.value;
    const hasHeaders = chkHeaders.checked;
    const pretty = chkPretty.checked;

    const lines = raw.split('\n').filter(l => l.trim());
    if (lines.length === 0) { output.value = ''; return; }

    const allRows = lines.map(l => parseCSVLine(l, delim));

    let headers;
    let dataRows;
    if (hasHeaders) {
      headers = allRows[0].map(h => h.trim());
      dataRows = allRows.slice(1);
    } else {
      const maxCols = Math.max(...allRows.map(r => r.length));
      headers = Array.from({ length: maxCols }, (_, i) => 'col' + (i + 1));
      dataRows = allRows;
    }

    const result = dataRows.map(row => {
      const obj = {};
      headers.forEach((h, i) => {
        let val = (row[i] || '').trim();
        if (val === 'true') val = true;
        else if (val === 'false') val = false;
        else if (val === 'null') val = null;
        else if (/^-?\d+$/.test(val)) val = parseInt(val, 10);
        else if (/^-?\d+\.\d+$/.test(val)) val = parseFloat(val);
        obj[h] = val;
      });
      return obj;
    });

    output.value = pretty ? JSON.stringify(result, null, 2) : JSON.stringify(result);
  }

  if (btnConvert) btnConvert.addEventListener('click', convert);
  if (btnCopy) btnCopy.addEventListener('click', async () => {
    if (!output.value) return;
    await navigator.clipboard.writeText(output.value);
    btnCopy.textContent = '¡Copiado!';
    setTimeout(() => btnCopy.textContent = 'Copiar', 2000);
  });
  if (btnClear) btnClear.addEventListener('click', () => {
    input.value = '';
    output.value = '';
  });

  console.log('CSV to JSON Advanced initialized');
}
