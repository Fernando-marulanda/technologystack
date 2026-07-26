/**
 * timestamp-converter.js
 * Convertidor de timestamps Unix a fechas legibles y viceversa.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Timestamp Converter</h1><p>Convierte timestamps Unix a fechas legibles y viceversa.</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-6">
        <label class="form-label">Timestamp Unix (segundos o milisegundos)</label>
        <input type="text" id="ts-input" class="form-control" placeholder="Ej: 1700000000 o 1700000000000" oninput="tsConvert()">
      </div>
      <div class="form-group mb-6">
        <label class="form-label">Fecha Legible</label>
        <input type="text" id="ts-readable" class="form-control" readonly style="font-family:var(--font-family-mono);">
      </div>
      <div class="grid gap-4 sm:grid-cols-2 mb-6">
        <div class="form-group">
          <label class="form-label">ISO 8601</label>
          <input type="text" id="ts-iso" class="form-control" readonly style="font-family:var(--font-family-mono);font-size:13px;">
        </div>
        <div class="form-group">
          <label class="form-label">UTC String</label>
          <input type="text" id="ts-utc" class="form-control" readonly style="font-family:var(--font-family-mono);font-size:13px;">
        </div>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary" onclick="tsNow()">Ahora</button>
        <button class="btn btn-secondary" onclick="tsCopy()">Copiar Todo</button>
      </div>
      <hr style="border-color:var(--color-border);margin:1.5rem 0;">
      <div class="form-group mb-4">
        <label class="form-label">Fecha a Convertir</label>
        <input type="datetime-local" id="ts-date-input" class="form-control" oninput="tsFromDate()">
      </div>
      <div class="form-group">
        <label class="form-label">Timestamp Resultante</label>
        <input type="text" id="ts-date-output" class="form-control" readonly style="font-family:var(--font-family-mono);">
      </div>
    </div>`;

  window.tsConvert = () => {
    let val = document.getElementById('ts-input').value.trim();
    if (!val) { ['ts-readable','ts-iso','ts-utc'].forEach(id => document.getElementById(id).value = ''); return; }
    let ms = parseInt(val);
    if (isNaN(ms)) return;
    if (val.length <= 10) ms *= 1000;
    const d = new Date(ms);
    document.getElementById('ts-readable').value = d.toLocaleString('es');
    document.getElementById('ts-iso').value = d.toISOString();
    document.getElementById('ts-utc').value = d.toUTCString();
  };

  window.tsNow = () => {
    const now = Math.floor(Date.now() / 1000);
    document.getElementById('ts-input').value = now;
    tsConvert();
    const d = new Date();
    document.getElementById('ts-date-input').value = d.toISOString().slice(0, 16);
    tsFromDate();
  };

  window.tsFromDate = () => {
    const val = document.getElementById('ts-date-input').value;
    if (!val) return;
    const d = new Date(val);
    document.getElementById('ts-date-output').value = Math.floor(d.getTime() / 1000) + ' (s) / ' + d.getTime() + ' (ms)';
  };

  window.tsCopy = async () => {
    const data = `Timestamp: ${document.getElementById('ts-input').value}\nISO: ${document.getElementById('ts-iso').value}\nUTC: ${document.getElementById('ts-utc').value}`;
    await navigator.clipboard.writeText(data);
  };
}
