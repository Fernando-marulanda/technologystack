/** csv-to-json.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">CSV ↔ JSON Converter</h1><p>Convierte entre los formatos CSV y JSON con un clic.</p></header>
    <div class="grid gap-6 lg:grid-cols-2">
      <div class="glass-panel p-6 flex flex-col">
        <div class="flex justify-between mb-2"><label class="form-label mb-0">CSV</label><button class="btn btn-sm btn-primary" onclick="csvToJson()">CSV → JSON →</button></div>
        <textarea id="csv-input" class="form-control flex-1" placeholder="id,name,age&#10;1,Alice,30&#10;2,Bob,25" rows="12"></textarea>
      </div>
      <div class="glass-panel p-6 flex flex-col">
        <div class="flex justify-between mb-2"><label class="form-label mb-0">JSON</label><button class="btn btn-sm btn-outline" onclick="jsonToCsv()">← JSON → CSV</button></div>
        <textarea id="json-input-csv" class="form-control flex-1" rows="12" style="font-family:var(--font-family-mono);font-size:12px;"></textarea>
      </div>
    </div>`;
  window.csvToJson = () => {
    const csv = document.getElementById('csv-input').value.trim();
    const lines = csv.split('\n');
    const headers = lines[0].split(',').map(h=>h.trim());
    const result = lines.slice(1).map(line => { const vals = line.split(','); return Object.fromEntries(headers.map((h,i)=>[h, vals[i]?.trim() || ''])); });
    document.getElementById('json-input-csv').value = JSON.stringify(result, null, 2);
  };
  window.jsonToCsv = () => {
    try {
      const arr = JSON.parse(document.getElementById('json-input-csv').value);
      if(!Array.isArray(arr)) { alert('JSON debe ser un array de objetos'); return; }
      const headers = Object.keys(arr[0]);
      const rows = arr.map(obj => headers.map(h => obj[h]).join(','));
      document.getElementById('csv-input').value = [headers.join(','), ...rows].join('\n');
    } catch(e) { alert('JSON inválido: ' + e.message); }
  };
}
