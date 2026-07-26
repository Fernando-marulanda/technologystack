/**
 * uuid-batch.js
 * Generador masivo de UUIDs con opciones avanzadas.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">UUID Batch Generator</h1><p>Genera múltiples UUIDs de una vez con formato personalizable.</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="grid gap-4 sm:grid-cols-2 mb-6">
        <div class="form-group">
          <label class="form-label">Cantidad (1-1000)</label>
          <input type="number" id="ubb-count" class="form-control" value="10" min="1" max="1000">
        </div>
        <div class="form-group">
          <label class="form-label">Versión</label>
          <select id="ubb-version" class="form-control">
            <option value="4">v4 (Aleatorio)</option>
            <option value="1">v1 (Timestamp)</option>
          </select>
        </div>
      </div>
      <div class="form-group mb-6">
        <label class="form-label">Formato</label>
        <div class="flex flex-wrap gap-2">
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="radio" name="ubb-format" value="standard" checked style="accent-color:var(--color-primary);"> Estándar (con guiones)</label>
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="radio" name="ubb-format" value="nohyphen" style="accent-color:var(--color-primary);"> Sin guiones</label>
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="radio" name="ubb-format" value="upper" style="accent-color:var(--color-primary);"> Mayúsculas</label>
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="radio" name="ubb-format" value="braces" style="accent-color:var(--color-primary);"> Con llaves {}</label>
        </div>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary" onclick="ubbGenerate()">Generar</button>
        <button class="btn btn-secondary" onclick="ubbCopyAll()">Copiar Todo</button>
        <button class="btn btn-outline" onclick="ubbDownload()">Descargar .txt</button>
      </div>
      <div class="form-group">
        <label class="form-label">Resultado (<span id="ubb-total">0</span> UUIDs)</label>
        <textarea id="ubb-output" class="form-control" rows="12" readonly style="font-family:var(--font-family-mono);font-size:12px;background:rgba(0,0,0,0.2);"></textarea>
      </div>
    </div>`;

  function generateUUIDv4() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
    return ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c =>
      (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)
    );
  }

  function generateUUIDv1() {
    const t = Date.now();
    const tHex = t.toString(16).padStart(12, '0');
    const timeLow = tHex.substring(2);
    const timeMid = tHex.substring(0, 2);
    const timeHi = '1' + tHex.substring(0, 3);
    const clock = crypto.getRandomValues(new Uint8Array(2));
    const node = crypto.getRandomValues(new Uint8Array(6));
    return `${timeLow}-${timeMid}-${timeHi}-${((clock[0] & 0x3f) | 0x80).toString(16).padStart(2,'0')}${clock[1].toString(16).padStart(2,'0')}-${node[0].toString(16).padStart(2,'0')}${Array.from(node.slice(1)).map(b=>b.toString(16).padStart(2,'0')).join('')}`;
  }

  function formatUUID(uuid, format) {
    let result = uuid;
    if (format === 'nohyphen') result = uuid.replace(/-/g, '');
    else if (format === 'upper') result = uuid.toUpperCase();
    else if (format === 'braces') result = '{' + uuid + '}';
    return result;
  }

  window.ubbGenerate = () => {
    let count = parseInt(document.getElementById('ubb-count').value) || 10;
    count = Math.max(1, Math.min(1000, count));
    const version = document.getElementById('ubb-version').value;
    const format = document.querySelector('input[name="ubb-format"]:checked').value;
    const uuids = Array.from({ length: count }, () => version === '1' ? generateUUIDv1() : generateUUIDv4());
    document.getElementById('ubb-output').value = uuids.map(u => formatUUID(u, format)).join('\n');
    document.getElementById('ubb-total').textContent = count;
  };

  window.ubbCopyAll = async () => {
    const v = document.getElementById('ubb-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };

  window.ubbDownload = () => {
    const v = document.getElementById('ubb-output').value;
    if (!v) return;
    const blob = new Blob([v], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'uuids.txt';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  ubbGenerate();
}
