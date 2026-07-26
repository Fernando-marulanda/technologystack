/**
 * url-decode.js
 * Decodifica URLs y componentes codificados.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">URL Decode</h1><p>Decodifica URLs, componentes URL y caracteres especiales codificados.</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">URL o Texto Codificado</label>
        <textarea id="urd-input" class="form-control" rows="4" placeholder="Ej: https%3A%2F%2Fexample.com%2Fpath%3Fq%3Dhello%20world" oninput="urdDecode()"></textarea>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary" onclick="urdDecode()">Decodificar URL</button>
        <button class="btn btn-outline" onclick="urdDecodeComponent()">Decodificar Componente</button>
        <button class="btn btn-secondary" onclick="urdCopy()">Copiar</button>
      </div>
      <div class="form-group mb-4">
        <label class="form-label">Resultado</label>
        <textarea id="urd-output" class="form-control" rows="4" readonly style="font-family:var(--font-family-mono);font-size:13px;background:rgba(0,0,0,0.2);"></textarea>
      </div>
      <hr style="border-color:var(--color-border);margin:1.5rem 0;">
      <div class="form-group">
        <label class="form-label">Vista de Parámetros</label>
        <div id="urd-params" style="font-family:var(--font-family-mono);font-size:13px;"></div>
      </div>
    </div>`;

  window.urdDecode = () => {
    const raw = document.getElementById('urd-input').value;
    if (!raw) { document.getElementById('urd-output').value = ''; return; }
    try {
      const decoded = decodeURIComponent(raw.replace(/\+/g, ' '));
      document.getElementById('urd-output').value = decoded;
      parseParams(decoded);
    } catch (e) {
      document.getElementById('urd-output').value = 'Error: ' + e.message;
    }
  };

  window.urdDecodeComponent = () => {
    const raw = document.getElementById('urd-input').value;
    if (!raw) return;
    try {
      document.getElementById('urd-output').value = decodeURIComponent(raw);
    } catch (e) {
      document.getElementById('urd-output').value = 'Error: ' + e.message;
    }
  };

  window.urdCopy = async () => {
    const v = document.getElementById('urd-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };

  function parseParams(url) {
    const container = document.getElementById('urd-params');
    try {
      const u = new URL(url);
      const params = [...u.searchParams.entries()];
      if (params.length === 0) { container.innerHTML = '<span style="color:var(--color-text-muted);">No se encontraron parámetros</span>'; return; }
      container.innerHTML = params.map(([k, v]) =>
        `<div style="padding:4px 0;border-bottom:1px solid var(--color-border);"><span style="color:var(--color-primary);font-weight:600;">${k}</span> = <span>${v}</span></div>`
      ).join('');
    } catch {
      container.innerHTML = '<span style="color:var(--color-text-muted);">No se pudo parsear como URL completa</span>';
    }
  }
}
