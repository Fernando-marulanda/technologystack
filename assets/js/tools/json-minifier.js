/** json-minifier.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">JSON Minifier</h1><p>Elimina espacios y saltos de línea de un JSON para reducir su tamaño.</p></header>
    <div class="grid gap-6 lg:grid-cols-2">
      <div class="glass-panel p-6 flex flex-col">
        <div class="flex justify-between mb-2"><label class="form-label mb-0">JSON Original</label><span id="jm-size-in" style="font-size:12px;color:var(--color-text-muted);"></span></div>
        <textarea id="jm-input" class="form-control flex-1" rows="12" oninput="minifyJSON()" placeholder='{ "key": "value" }' style="font-family:var(--font-family-mono);font-size:13px;"></textarea>
      </div>
      <div class="glass-panel p-6 flex flex-col">
        <div class="flex justify-between mb-2"><label class="form-label mb-0">JSON Minificado</label><span id="jm-size-out" style="font-size:12px;color:var(--color-secondary);"></span></div>
        <textarea id="jm-output" class="form-control flex-1" rows="12" readonly style="font-family:var(--font-family-mono);font-size:13px;word-break:break-all;"></textarea>
      </div>
    </div>`;
  window.minifyJSON = () => {
    const raw = document.getElementById('jm-input').value;
    document.getElementById('jm-size-in').textContent = `${raw.length} bytes`;
    try {
      const mini = JSON.stringify(JSON.parse(raw));
      document.getElementById('jm-output').value = mini;
      document.getElementById('jm-size-out').textContent = `${mini.length} bytes (${Math.round((1-mini.length/raw.length)*100)}% menos)`;
    } catch(e) { document.getElementById('jm-output').value = 'JSON inválido: ' + e.message; }
  };
}
