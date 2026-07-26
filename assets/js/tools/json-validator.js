/** json-validator.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">JSON Validator</h1><p>Valida la sintaxis de cualquier estructura JSON al instante.</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4"><label class="form-label">JSON a Validar</label>
        <textarea id="jv-input" class="form-control" rows="12" oninput="validateJSON()" placeholder='{&#10;  "key": "value"&#10;}' style="font-family:var(--font-family-mono);font-size:13px;"></textarea>
      </div>
      <div id="jv-status" class="glass-panel p-4 text-center" style="font-size:1.1rem;min-height:60px;"></div>
    </div>`;
  window.validateJSON = () => {
    const txt = document.getElementById('jv-input').value.trim();
    const el = document.getElementById('jv-status');
    if(!txt) { el.innerHTML=''; return; }
    try { JSON.parse(txt); el.innerHTML='<span style="color:var(--color-secondary);font-size:1.5rem;">✓ JSON Válido</span>'; }
    catch(e) { el.innerHTML=`<span style="color:var(--color-error);">✕ JSON Inválido</span><br><small style="color:#A1A1AA;">${e.message}</small>`; }
  };
}
