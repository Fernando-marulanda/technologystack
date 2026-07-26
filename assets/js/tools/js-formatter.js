/**
 * js-formatter.js
 * Formatea y beautifica código JavaScript.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">JS Formatter</h1><p>Formatea y beautifica código JavaScript con indentación correcta.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:65vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">JS de Entrada</label>
          <button class="btn btn-sm btn-outline" onclick="document.getElementById('js-fmt-input').value='';document.getElementById('js-fmt-output').value='';">Limpiar</button>
        </div>
        <textarea id="js-fmt-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" placeholder="Pega tu JavaScript aquí..."></textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">JS Formateado</label>
          <button class="btn btn-sm btn-secondary" onclick="jsFmtCopy()">Copiar</button>
        </div>
        <textarea id="js-fmt-output" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
    </div>
    <div class="flex gap-3 mt-4">
      <button class="btn btn-primary" onclick="jsFmtRun()">Formatear</button>
    </div>`;

  window.jsFmtRun = () => {
    const raw = document.getElementById('js-fmt-input').value;
    document.getElementById('js-fmt-output').value = formatJS(raw);
  };

  window.jsFmtCopy = async () => {
    const v = document.getElementById('js-fmt-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };

  function formatJS(code) {
    let formatted = '';
    let indent = 0;
    const indentStr = '  ';
    let inString = false;
    let stringChar = '';
    let i = 0;
    const clean = code.replace(/\s+/g, ' ').trim();

    while (i < clean.length) {
      const ch = clean[i];
      if (inString) {
        formatted += ch;
        if (ch === '\\') { formatted += clean[++i]; }
        else if (ch === stringChar) inString = false;
        i++; continue;
      }
      if (ch === '"' || ch === "'" || ch === '`') {
        inString = true; stringChar = ch; formatted += ch; i++; continue;
      }
      if (ch === '{') {
        formatted += ' {\n' + indentStr.repeat(++indent);
        i++; continue;
      }
      if (ch === '}') {
        indent = Math.max(0, indent - 1);
        formatted += '\n' + indentStr.repeat(indent) + '}';
        i++; if (clean[i] === ';') formatted += ';'; i++; continue;
      }
      if (ch === ';') {
        formatted += ';\n' + indentStr.repeat(indent);
        i++; continue;
      }
      formatted += ch;
      i++;
    }
    return formatted.replace(/\n{3,}/g, '\n\n').trim();
  }
}
