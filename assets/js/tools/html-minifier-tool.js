/**
 * html-minifier-tool.js
 * Minifica HTML eliminando espacios, comentarios y saltos innecesarios.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">HTML Minifier</h1><p>Minifica HTML eliminando espacios y comentarios innecesarios.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:65vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">HTML de Entrada</label>
          <button id="htm-min-clear" class="btn btn-sm btn-outline" style="border:none;">Limpiar</button>
        </div>
        <textarea id="htm-min-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" placeholder="Pega tu HTML aquí..."></textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">HTML Minificado</label>
          <div class="flex gap-2">
            <button id="htm-min-copy" class="btn btn-sm btn-secondary">Copiar</button>
            <button id="htm-min-download" class="btn btn-sm btn-outline">Descargar</button>
          </div>
        </div>
        <textarea id="htm-min-output" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
    </div>
    <div class="flex gap-3 mt-4 items-center flex-wrap">
      <button id="htm-min-run" class="btn btn-primary">Minificar</button>
      <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
        <input type="checkbox" id="htm-min-comments" checked> Eliminar comentarios
      </label>
      <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
        <input type="checkbox" id="htm-min-whitespace" checked> Eliminar espacios extra
      </label>
      <span id="htm-min-stats" class="text-sm" style="color:var(--color-text-muted);margin-left:auto;"></span>
    </div>`;

  const input = document.getElementById('htm-min-input');
  const output = document.getElementById('htm-min-output');
  const stats = document.getElementById('htm-min-stats');
  const removeComments = document.getElementById('htm-min-comments');
  const removeWhitespace = document.getElementById('htm-min-whitespace');

  function minifyHTML(html) {
    let result = html;
    if (removeComments.checked) {
      result = result.replace(/<!--[\s\S]*?-->/g, '');
    }
    result = result.replace(/<(script|style)[^>]*>([\s\S]*?)<\/\1>/gi, (match, tag, content) => {
      return `<${tag}>${content.replace(/\s{2,}/g, ' ').trim()}</${tag}>`;
    });
    result = result.replace(/>\s+</g, '><');
    result = result.replace(/\s{2,}/g, ' ');
    if (removeWhitespace.checked) {
      result = result.replace(/\n/g, '').replace(/\t/g, '');
    }
    return result.trim();
  }

  document.getElementById('htm-min-run').addEventListener('click', () => {
    const raw = input.value;
    if (!raw.trim()) { output.value = ''; stats.textContent = ''; return; }
    const minified = minifyHTML(raw);
    output.value = minified;
    const saved = ((1 - minified.length / raw.length) * 100).toFixed(1);
    stats.textContent = `${raw.length} → ${minified.length} bytes (${saved}% reducción)`;
  });

  document.getElementById('htm-min-clear').addEventListener('click', () => {
    input.value = '';
    output.value = '';
    stats.textContent = '';
  });

  document.getElementById('htm-min-copy').addEventListener('click', async () => {
    if (output.value) { await navigator.clipboard.writeText(output.value); }
  });

  document.getElementById('htm-min-download').addEventListener('click', () => {
    if (!output.value) return;
    const blob = new Blob([output.value], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'minified.html';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  console.log('HTML Minifier initialized');
}
