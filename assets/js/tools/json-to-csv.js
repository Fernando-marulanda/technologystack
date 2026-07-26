/**
 * json-to-csv.js
 * Convierte JSON (array de objetos) a CSV de forma bidireccional.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">JSON to CSV</h1><p>Convierte entre JSON (array de objetos) y formato CSV.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:65vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">JSON (array de objetos)</label>
          <button class="btn btn-sm btn-outline" onclick="document.getElementById('j2c-input').value='';document.getElementById('j2c-output').value='';">Limpiar</button>
        </div>
        <textarea id="j2c-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" placeholder='[{"nombre":"Juan","edad":30},{"nombre":"Ana","edad":25}]'></textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">CSV</label>
          <button class="btn btn-sm btn-secondary" onclick="j2cCopy()">Copiar</button>
        </div>
        <textarea id="j2c-output" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
    </div>
    <div class="flex gap-3 mt-4">
      <button class="btn btn-primary" onclick="j2cToJsonCsv()">JSON → CSV</button>
      <button class="btn btn-outline" onclick="j2cCsvToJson()">CSV → JSON</button>
    </div>`;

  window.j2cToJsonCsv = () => {
    const raw = document.getElementById('j2c-input').value.trim();
    if (!raw) return;
    try {
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr) || arr.length === 0) throw new Error('Se espera un array de objetos');
      const headers = [...new Set(arr.flatMap(obj => Object.keys(obj)))];
      const csvRows = [headers.join(',')];
      arr.forEach(obj => {
        csvRows.push(headers.map(h => {
          const val = obj[h] !== undefined ? String(obj[h]) : '';
          return val.includes(',') || val.includes('"') || val.includes('\n') ? '"' + val.replace(/"/g, '""') + '"' : val;
        }).join(','));
      });
      document.getElementById('j2c-output').value = csvRows.join('\n');
    } catch (e) {
      document.getElementById('j2c-output').value = 'Error: ' + e.message;
    }
  };

  window.j2cCsvToJson = () => {
    const raw = document.getElementById('j2c-input').value.trim();
    if (!raw) return;
    try {
      const lines = raw.split('\n').filter(l => l.trim());
      if (lines.length < 2) throw new Error('CSV debe tener al menos encabezados y una fila de datos');
      const headers = parseCsvLine(lines[0]);
      const result = lines.slice(1).map(line => {
        const values = parseCsvLine(line);
        const obj = {};
        headers.forEach((h, i) => { obj[h.trim()] = values[i] !== undefined ? values[i].trim() : ''; });
        return obj;
      });
      document.getElementById('j2c-output').value = JSON.stringify(result, null, 2);
    } catch (e) {
      document.getElementById('j2c-output').value = 'Error: ' + e.message;
    }
  };

  window.j2cCopy = async () => {
    const v = document.getElementById('j2c-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };

  function parseCsvLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQuotes) {
        if (ch === '"' && line[i + 1] === '"') { current += '"'; i++; }
        else if (ch === '"') inQuotes = false;
        else current += ch;
      } else {
        if (ch === '"') inQuotes = true;
        else if (ch === ',') { result.push(current); current = ''; }
        else current += ch;
      }
    }
    result.push(current);
    return result;
  }
}
