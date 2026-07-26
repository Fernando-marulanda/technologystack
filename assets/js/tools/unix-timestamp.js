/** unix-timestamp.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Unix Timestamp Converter</h1><p>Convierte entre timestamps Unix y fechas legibles.</p></header>
    <div class="glass-panel p-6 max-w-xl mx-auto">
      <div class="glass-panel p-4 text-center mb-8">
        <div style="font-size:0.75rem;text-transform:uppercase;color:var(--color-text-muted);margin-bottom:4px;">Timestamp Actual</div>
        <div id="ts-now" style="font-size:2.5rem;font-weight:bold;font-family:var(--font-family-mono);color:var(--color-primary);"></div>
      </div>
      <div class="form-group mb-4"><label class="form-label">Timestamp Unix (ms o s)</label>
        <input id="ts-input" class="form-control form-control-sans" placeholder="1700000000" style="font-family:var(--font-family-mono);">
        <button class="btn btn-primary mt-3 w-full" onclick="tsConvert()">Convertir → Fecha</button>
        <div id="ts-result" class="mt-4"></div>
      </div>
      <hr style="border-color:var(--color-border);margin:16px 0;">
      <div class="form-group"><label class="form-label">Fecha y Hora (ISO)</label>
        <input id="dt-input" class="form-control form-control-sans" type="datetime-local">
        <button class="btn btn-outline mt-3 w-full" onclick="dtConvert()">Convertir → Timestamp</button>
        <div id="dt-result" class="mt-4"></div>
      </div>
    </div>`;
  setInterval(() => { document.getElementById('ts-now').textContent = Math.floor(Date.now()/1000); }, 1000);
  window.tsConvert = () => {
    let val = parseInt(document.getElementById('ts-input').value);
    if(isNaN(val)) return;
    if(val < 1e10) val *= 1000;
    const d = new Date(val);
    document.getElementById('ts-result').innerHTML = `<div class="glass-panel p-4">
      <div style="font-size:12px;color:var(--color-text-muted);">UTC</div><div style="font-family:var(--font-family-mono);">${d.toUTCString()}</div>
      <div style="font-size:12px;color:var(--color-text-muted);margin-top:8px;">ISO 8601</div><div style="font-family:var(--font-family-mono);">${d.toISOString()}</div>
    </div>`;
  };
  window.dtConvert = () => {
    const val = document.getElementById('dt-input').value;
    if(!val) return;
    const ts = Math.floor(new Date(val).getTime()/1000);
    document.getElementById('dt-result').innerHTML = `<div class="glass-panel p-4 text-center"><span style="font-family:var(--font-family-mono);font-size:1.5rem;color:var(--color-primary);">${ts}</span></div>`;
  };
  document.getElementById('ts-now').textContent = Math.floor(Date.now()/1000);
}
