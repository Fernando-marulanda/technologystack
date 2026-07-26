/**
 * json-to-csv-pro.js
 * Convierte JSON anidado a CSV con opciones avanzadas.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">JSON to CSV Pro</h1><p>Convierte JSON anidado a CSV con opciones avanzadas.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:70vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">JSON (array de objetos)</label>
          <div class="flex gap-2">
            <button class="btn btn-sm btn-outline" onclick="j2cpLoadSample()">Ejemplo</button>
            <button class="btn btn-sm btn-outline" onclick="document.getElementById('j2cp-input').value='';document.getElementById('j2cp-output').value='';document.getElementById('j2cp-cols').innerHTML='';">Limpiar</button>
          </div>
        </div>
        <textarea id="j2cp-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" placeholder='[{"nombre":"Juan","direccion":{"ciudad":"Madrid","cp":"28001"},"roles":["admin","user"]}]'></textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">CSV</label>
          <div class="flex gap-2">
            <button class="btn btn-sm btn-secondary" onclick="j2cpCopy()">Copiar</button>
            <button class="btn btn-sm btn-outline" onclick="j2cpDownload()">Descargar</button>
          </div>
        </div>
        <textarea id="j2cp-output" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
    </div>
    <div class="glass-panel p-6 max-w-4xl mx-auto mt-6">
      <h2 class="form-label mb-4">Opciones Avanzadas</h2>
      <div class="grid gap-4 sm:grid-cols-4 mb-4">
        <div class="form-group">
          <label class="form-label">Delimitador</label>
          <select id="j2cp-delim" class="form-control">
            <option value=",">Coma (,)</option>
            <option value=";">Punto y coma (;)</option>
            <option value="&#9;">Tab</option>
            <option value="|">Pipe (|)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Carácter de Cita</label>
          <select id="j2cp-quote" class="form-control">
            <option value='"'>Dobles comillas (")</option>
            <option value="'">Simple comilla (')</option>
            <option value="">Ninguna</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">&nbsp;</label>
          <label class="form-label flex items-center gap-2" style="font-weight:normal;">
            <input type="checkbox" id="j2cp-flatten" checked> Aplanar objetos anidados
          </label>
        </div>
        <div class="form-group">
          <label class="form-label">&nbsp;</label>
          <label class="form-label flex items-center gap-2" style="font-weight:normal;">
            <input type="checkbox" id="j2cp-arrays" checked> Convertir arrays a strings
          </label>
        </div>
      </div>
      <div class="form-group mb-4">
        <label class="form-label">Columnas Seleccionadas</label>
        <div id="j2cp-cols" class="flex flex-wrap gap-2" style="min-height:32px;"></div>
      </div>
      <div class="flex gap-3">
        <button class="btn btn-primary" onclick="j2cpConvert()">Convertir JSON a CSV</button>
      </div>
    </div>`;

  console.log('JSON to CSV Pro initialized');

  let allColumns = [];
  let selectedColumns = [];

  window.j2cpLoadSample = function() {
    document.getElementById('j2cp-input').value = JSON.stringify([
      { id: 1, nombre: 'Juan García', edad: 30, direccion: { ciudad: 'Madrid', cp: '28001', pais: 'España' }, roles: ['admin', 'user'], activo: true },
      { id: 2, nombre: 'Ana López', edad: 25, direccion: { ciudad: 'Barcelona', cp: '08001', pais: 'España' }, roles: ['user'], activo: true },
      { id: 3, nombre: 'Carlos Ruiz', edad: 35, direccion: { ciudad: 'Valencia', cp: '46001', pais: 'España' }, roles: ['user', 'moderator'], activo: false },
      { id: 4, nombre: 'María García', edad: 28, direccion: { ciudad: 'Sevilla', cp: '41001', pais: 'España' }, roles: ['admin'], activo: true }
    ], null, 2);
    j2cpConvert();
  };

  function flattenObject(obj, prefix) {
    const result = {};
    for (const key of Object.keys(obj)) {
      const fullKey = prefix ? `${prefix}.${key}` : key;
      const val = obj[key];
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        Object.assign(result, flattenObject(val, fullKey));
      } else if (Array.isArray(val)) {
        result[fullKey] = val;
      } else {
        result[fullKey] = val;
      }
    }
    return result;
  }

  function parseCsvLine(line, delim, quote) {
    const result = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQuotes) {
        if (ch === quote && line[i + 1] === quote) { current += quote; i++; }
        else if (ch === quote) inQuotes = false;
        else current += ch;
      } else {
        if (ch === quote) inQuotes = true;
        else if (ch === delim) { result.push(current); current = ''; }
        else current += ch;
      }
    }
    result.push(current);
    return result;
  }

  window.j2cpConvert = function() {
    const raw = document.getElementById('j2cp-input').value.trim();
    if (!raw) return;

    try {
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr) || arr.length === 0) throw new Error('Se espera un array no vacío de objetos');

      const flatten = document.getElementById('j2cp-flatten').checked;
      const convertArrays = document.getElementById('j2cp-arrays').checked;
      const delim = document.getElementById('j2cp-delim').value;
      const quote = document.getElementById('j2cp-quote').value;

      const processed = arr.map(item => {
        let flat = flatten ? flattenObject(item, '') : item;
        if (convertArrays) {
          for (const key of Object.keys(flat)) {
            if (Array.isArray(flat[key])) flat[key] = flat[key].join('; ');
          }
        }
        return flat;
      });

      allColumns = [...new Set(processed.flatMap(obj => Object.keys(obj)))];
      if (selectedColumns.length === 0) selectedColumns = [...allColumns];

      renderColumns();

      const activeCols = selectedColumns.filter(c => allColumns.includes(c));
      if (activeCols.length === 0) {
        document.getElementById('j2cp-output').value = 'No hay columnas seleccionadas';
        return;
      }

      const csvLines = [activeCols.join(delim)];
      processed.forEach(obj => {
        const row = activeCols.map(col => {
          let val = obj[col] !== undefined ? String(obj[col]) : '';
          if (val.includes(delim) || val.includes(quote) || val.includes('\n')) {
            val = quote + val.replace(new RegExp(quote, 'g'), quote + quote) + quote;
          }
          return val;
        });
        csvLines.push(row.join(delim));
      });

      document.getElementById('j2cp-output').value = csvLines.join('\n');
    } catch (e) {
      document.getElementById('j2cp-output').value = 'Error: ' + e.message;
    }
  };

  function renderColumns() {
    const container = document.getElementById('j2cp-cols');
    container.innerHTML = allColumns.map(col => {
      const checked = selectedColumns.includes(col) ? 'checked' : '';
      return `<label class="form-label flex items-center gap-1" style="font-weight:normal;font-size:0.85rem;">
        <input type="checkbox" ${checked} onchange="j2cpToggleCol('${col}', this.checked)"> ${col}
      </label>`;
    }).join('');
  }

  window.j2cpToggleCol = function(col, checked) {
    if (checked) {
      if (!selectedColumns.includes(col)) selectedColumns.push(col);
    } else {
      selectedColumns = selectedColumns.filter(c => c !== col);
    }
    j2cpConvert();
  };

  window.j2cpCopy = async function() {
    const v = document.getElementById('j2cp-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };

  window.j2cpDownload = function() {
    const v = document.getElementById('j2cp-output').value;
    if (!v) return;
    const bom = '\uFEFF';
    const blob = new Blob([bom + v], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'datos.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };
}