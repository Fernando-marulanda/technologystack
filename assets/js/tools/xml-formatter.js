/**
 * xml-formatter.js
 * Formatea y beautifica código XML.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">XML Formatter</h1><p>Formatea y beautifica código XML con indentación correcta.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:65vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">XML de Entrada</label>
          <button class="btn btn-sm btn-outline" onclick="document.getElementById('xml-fmt-input').value='';document.getElementById('xml-fmt-output').value='';">Limpiar</button>
        </div>
        <textarea id="xml-fmt-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" placeholder="Pega tu XML aquí..."></textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">XML Formateado</label>
          <button class="btn btn-sm btn-secondary" onclick="xmlFmtCopy()">Copiar</button>
        </div>
        <textarea id="xml-fmt-output" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
    </div>
    <div class="flex gap-3 mt-4">
      <button class="btn btn-primary" onclick="xmlFmtRun()">Formatear</button>
    </div>`;

  window.xmlFmtRun = () => {
    const raw = document.getElementById('xml-fmt-input').value;
    document.getElementById('xml-fmt-output').value = formatXML(raw);
  };

  window.xmlFmtCopy = async () => {
    const v = document.getElementById('xml-fmt-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };

  function formatXML(xml) {
    let formatted = '';
    let indent = 0;
    const tab = '  ';
    const tokens = xml.replace(/>\s+</g, '>\n<').split('\n');

    for (let token of tokens) {
      token = token.trim();
      if (!token) continue;
      if (token.startsWith('<?')) {
        formatted += tab.repeat(indent) + token + '\n';
      } else if (token.startsWith('<!')) {
        formatted += tab.repeat(indent) + token + '\n';
      } else if (token.startsWith('</')) {
        indent = Math.max(0, indent - 1);
        formatted += tab.repeat(indent) + token + '\n';
      } else if (token.endsWith('/>')) {
        formatted += tab.repeat(indent) + token + '\n';
      } else if (token.startsWith('<')) {
        formatted += tab.repeat(indent) + token + '\n';
        indent++;
      } else {
        formatted += tab.repeat(indent) + token + '\n';
      }
    }
    return formatted.trim();
  }
}
