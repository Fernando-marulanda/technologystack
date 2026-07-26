/**
 * js-minifier.js
 * Minifica código JavaScript eliminando comentarios, espacios y saltos innecesarios.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">JS Minifier</h1><p>Minifica código JavaScript para producción.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:65vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">JS de Entrada</label>
          <button class="btn btn-sm btn-outline" onclick="document.getElementById('js-min-input').value='';document.getElementById('js-min-output').value='';document.getElementById('js-min-stats').textContent='';">Limpiar</button>
        </div>
        <textarea id="js-min-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" placeholder="Pega tu JavaScript aquí..."></textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">JS Minificado</label>
          <button class="btn btn-sm btn-secondary" onclick="jsMinCopy()">Copiar</button>
        </div>
        <textarea id="js-min-output" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
    </div>
    <div class="flex gap-3 mt-4 items-center">
      <button class="btn btn-primary" onclick="jsMinRun()">Minificar</button>
      <span id="js-min-stats" class="text-sm" style="color:var(--color-text-muted);"></span>
    </div>`;

  window.jsMinRun = () => {
    const raw = document.getElementById('js-min-input').value;
    let minified = raw;
    // Quitar comentarios de línea
    minified = minified.replace(/\/\/.*$/gm, '');
    // Quitar comentarios de bloque (sin incluir strings)
    minified = minified.replace(/\/\*[\s\S]*?\*\//g, '');
    // Quitar saltos de línea y espacios múltiples
    minified = minified.replace(/\s+/g, ' ');
    // Quitar espacios alrededor de operadores y puntuación
    minified = minified.replace(/\s*([{}();,=+\-*/<>!&|?:])\s*/g, '$1');
    // Restaurar espacios en operadores de dos caracteres
    minified = minified.replace(/(===|!==|==|!=|<=|>=|=>|\+\+|--|\+=|-=|\*=|\/=|&&|\|\||\.\.\.)/g, ' $1 ');
    minified = minified.replace(/\s{2,}/g, ' ').trim();
    document.getElementById('js-min-output').value = minified;
    const saved = raw.length > 0 ? ((1 - minified.length / raw.length) * 100).toFixed(1) : 0;
    document.getElementById('js-min-stats').textContent = `${raw.length} → ${minified.length} bytes (${saved}% reducción)`;
  };

  window.jsMinCopy = async () => {
    const v = document.getElementById('js-min-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };
}
