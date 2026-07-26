/**
 * css-minifier.js
 * Minifica CSS eliminando comentarios, espacios y saltos de línea innecesarios.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">CSS Minifier</h1><p>Minifica código CSS para producción reduciendo su tamaño al máximo.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:65vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">CSS de Entrada</label>
          <button class="btn btn-sm btn-outline" onclick="document.getElementById('css-min-input').value='';document.getElementById('css-min-output').value='';document.getElementById('css-min-stats').textContent='';">Limpiar</button>
        </div>
        <textarea id="css-min-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" placeholder="Pega tu CSS aquí..."></textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">CSS Minificado</label>
          <button class="btn btn-sm btn-secondary" onclick="cssMinCopy()">Copiar</button>
        </div>
        <textarea id="css-min-output" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
    </div>
    <div class="flex gap-3 mt-4 items-center">
      <button class="btn btn-primary" onclick="cssMinRun()">Minificar</button>
      <span id="css-min-stats" class="text-sm" style="color:var(--color-text-muted);"></span>
    </div>`;

  window.cssMinRun = () => {
    const raw = document.getElementById('css-min-input').value;
    const minified = raw.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,>~+])\s*/g, '$1').replace(/;}/g, '}').replace(/: /g, ':').trim();
    document.getElementById('css-min-output').value = minified;
    const saved = ((1 - minified.length / raw.length) * 100).toFixed(1);
    document.getElementById('css-min-stats').textContent = `${raw.length} → ${minified.length} bytes (${saved}% reducción)`;
  };

  window.cssMinCopy = async () => {
    const v = document.getElementById('css-min-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };
}
