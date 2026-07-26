/**
 * css-formatter.js
 * Formatea y beautifica código CSS con indentación correcta.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">CSS Formatter</h1><p>Formatea y beautifica código CSS con indentación correcta.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:65vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">CSS de Entrada</label>
          <button class="btn btn-sm btn-outline" onclick="document.getElementById('css-fmt-input').value='';document.getElementById('css-fmt-output').value='';">Limpiar</button>
        </div>
        <textarea id="css-fmt-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" placeholder="Pega tu CSS aquí..."></textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">CSS Formateado</label>
          <button class="btn btn-sm btn-secondary" onclick="cssFmtCopy()">Copiar</button>
        </div>
        <textarea id="css-fmt-output" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
    </div>
    <div class="flex gap-3 mt-4">
      <button class="btn btn-primary" onclick="cssFmtFormat()">Formatear</button>
      <button class="btn btn-outline" onclick="cssFmtMinify()">Minificar</button>
    </div>`;

  window.cssFmtFormat = () => {
    const raw = document.getElementById('css-fmt-input').value;
    document.getElementById('css-fmt-output').value = formatCSS(raw, 2);
  };

  window.cssFmtMinify = () => {
    const raw = document.getElementById('css-fmt-input').value;
    document.getElementById('css-fmt-output').value = raw.replace(/\s+/g, ' ').replace(/\s*([{}:;,])\s*/g, '$1').replace(/;}/g, '}').trim();
  };

  window.cssFmtCopy = async () => {
    const v = document.getElementById('css-fmt-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };

  function formatCSS(css, indent) {
    let formatted = '';
    let level = 0;
    const lines = css.replace(/\s+/g, ' ').replace(/\s*{\s*/g, ' {\n  ').replace(/\s*}\s*/g, '\n}\n\n').replace(/\s*;\s*/g, ';\n  ').replace(/\s*:\s*/g, ': ').split('\n');
    for (let line of lines) {
      line = line.trim();
      if (!line) continue;
      if (line === '}') { level--; }
      formatted += '  '.repeat(Math.max(0, level)) + line + '\n';
      if (line.endsWith('{')) level++;
    }
    return formatted.replace(/\n{3,}/g, '\n\n').trim();
  }
}
