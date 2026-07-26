/** uuid-validator.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">UUID Validator</h1><p>Verifica si una cadena es un UUID válido y detecta su versión.</p></header>
    <div class="glass-panel p-6 max-w-xl mx-auto">
      <div class="form-group mb-6"><label class="form-label">UUID a validar</label>
        <input id="uv-input" class="form-control form-control-sans" oninput="validateUUID()" placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" style="font-family:var(--font-family-mono);font-size:1rem;">
      </div>
      <div id="uv-result" class="glass-panel p-6 text-center" style="min-height:80px;"></div>
    </div>`;
  window.validateUUID = () => {
    const val = document.getElementById('uv-input').value.trim();
    const el = document.getElementById('uv-result');
    const patterns = {1:/^[0-9a-f]{8}-[0-9a-f]{4}-1[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,3:/^[0-9a-f]{8}-[0-9a-f]{4}-3[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,4:/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,5:/^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i};
    if(!val) { el.innerHTML=''; return; }
    const ver = Object.entries(patterns).find(([,re])=>re.test(val));
    if(ver) el.innerHTML=`<div style="color:var(--color-secondary);font-size:1.5rem;margin-bottom:8px;">✓ UUID Válido</div><div class="badge badge-primary">Versión ${ver[0]}</div>`;
    else el.innerHTML=`<div style="color:var(--color-error);font-size:1.5rem;">✕ UUID Inválido</div>`;
  };
}
