/**
 * html-formatter.js
 * Formatea y beautifica código HTML.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">HTML Formatter</h1><p>Formatea y beautifica código HTML con indentación correcta.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:65vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">HTML de Entrada</label>
          <button class="btn btn-sm btn-outline" onclick="document.getElementById('html-fmt-input').value='';document.getElementById('html-fmt-output').value='';">Limpiar</button>
        </div>
        <textarea id="html-fmt-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" placeholder="Pega tu HTML aquí..."></textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">HTML Formateado</label>
          <button class="btn btn-sm btn-secondary" onclick="htmlFmtCopy()">Copiar</button>
        </div>
        <textarea id="html-fmt-output" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
    </div>
    <div class="flex gap-3 mt-4">
      <button class="btn btn-primary" onclick="htmlFmtRun()">Formatear</button>
    </div>`;

  window.htmlFmtRun = () => {
    const raw = document.getElementById('html-fmt-input').value;
    document.getElementById('html-fmt-output').value = formatHTML(raw);
  };

  window.htmlFmtCopy = async () => {
    const v = document.getElementById('html-fmt-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };

  function formatHTML(html) {
    let formatted = '';
    let indent = 0;
    const tab = '  ';
    const selfClosing = /^area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr$/i;
    const voidElements = /^!DOCTYPE|meta|link|br|hr|input|img|area|base|col|embed|source|track|wbr$/i;
    const tokens = html.replace(/>\s+</g, '>\n<').split('\n');

    for (let token of tokens) {
      token = token.trim();
      if (!token) continue;
      if (token.startsWith('</')) {
        indent = Math.max(0, indent - 1);
        formatted += tab.repeat(indent) + token + '\n';
      } else if (token.startsWith('<')) {
        const isSelfClose = token.endsWith('/>') || voidElements.test(token.split(/\s/)[0].replace('<', '').replace('>', ''));
        const isClosing = token.startsWith('</');
        if (!isClosing) formatted += tab.repeat(indent) + token + '\n';
        else formatted += tab.repeat(indent) + token + '\n';
        if (!isSelfClose && !isClosing && !token.startsWith('<!')) indent++;
      } else {
        formatted += tab.repeat(indent) + token + '\n';
      }
    }
    return formatted.trim();
  }
}
