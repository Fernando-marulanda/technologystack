/**
 * xml-validator.js
 * Valida sintaxis de XML y muestra errores detallados.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">XML Validator</h1><p>Valida la sintaxis de tu código XML y muestra errores detallados.</p></header>
    <div class="glass-panel p-6 max-w-3xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">XML a Validar</label>
        <textarea id="xmlv-input" class="form-control" rows="10" style="font-family:var(--font-family-mono);font-size:13px;" placeholder="<root>\n  <element>contenido</element>\n</root>"></textarea>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary" onclick="xmlvValidate()">Validar</button>
        <button class="btn btn-outline" onclick="document.getElementById('xmlv-input').value='';document.getElementById('xmlv-result').innerHTML='';">Limpiar</button>
      </div>
      <div id="xmlv-result"></div>
    </div>`;

  window.xmlvValidate = () => {
    const raw = document.getElementById('xmlv-input').value.trim();
    const container = document.getElementById('xmlv-result');
    if (!raw) { container.innerHTML = ''; return; }

    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(raw, 'text/xml');
      const error = doc.querySelector('parsererror');
      if (error) {
        const msg = error.textContent;
        const lineMatch = msg.match(/line (\d+)/i);
        const line = lineMatch ? parseInt(lineMatch[1]) : null;
        container.innerHTML = `
          <div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:var(--radius-md);padding:16px;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
              <span style="color:var(--color-error);font-weight:700;">❌ XML Inválido</span>
              ${line ? `<span class="badge" style="background:rgba(239,68,68,0.2);color:var(--color-error);">Línea ${line}</span>` : ''}
            </div>
            <pre style="font-family:var(--font-family-mono);font-size:12px;color:var(--color-text-muted);white-space:pre-wrap;margin:0;">${escapeHtml(msg)}</pre>
          </div>`;
      } else {
        const tags = raw.match(/<\/?([a-zA-Z][\w.-]*)/g) || [];
        const attrs = raw.match(/\s([a-zA-Z][\w.-]*)=/g) || [];
        container.innerHTML = `
          <div style="background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);border-radius:var(--radius-md);padding:16px;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
              <span style="color:var(--color-success);font-weight:700;">✅ XML Válido</span>
            </div>
            <div style="font-size:13px;color:var(--color-text-muted);">
              Etiquetas encontradas: <strong>${tags.length}</strong> | Atributos: <strong>${attrs.length}</strong> | Tamaño: <strong>${raw.length}</strong> bytes
            </div>
          </div>`;
      }
    } catch (e) {
      container.innerHTML = `<div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:var(--radius-md);padding:16px;"><span style="color:var(--color-error);">Error: ${escapeHtml(e.message)}</span></div>`;
    }
  };

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}
