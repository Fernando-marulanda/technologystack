/** jwt-decoder.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">JWT Decoder</h1><p>Decodifica y analiza JSON Web Tokens (JWT) localmente sin enviar datos al servidor.</p></header>
    <div class="glass-panel p-6">
      <div class="form-group mb-4"><label class="form-label">JWT Token</label>
        <textarea id="jwt-input" class="form-control" rows="4" placeholder="Pega tu JWT aquí..."></textarea>
      </div>
      <button class="btn btn-primary mb-6" onclick="decodeJWT()">Decodificar</button>
      <div id="jwt-result" class="grid gap-4 lg:grid-cols-3 hidden">
        <div class="glass-panel p-4"><h3 class="text-primary mb-2" style="font-size:0.9rem;">HEADER</h3><pre id="jwt-header" class="code-block-pre" style="font-size:12px;overflow:auto;max-height:200px;margin:0;"></pre></div>
        <div class="glass-panel p-4"><h3 style="color:var(--color-secondary);font-size:0.9rem;" class="mb-2">PAYLOAD</h3><pre id="jwt-payload" class="code-block-pre" style="font-size:12px;overflow:auto;max-height:200px;margin:0;"></pre></div>
        <div class="glass-panel p-4"><h3 style="color:var(--color-warning);font-size:0.9rem;" class="mb-2">SIGNATURE</h3><code id="jwt-sig" style="font-size:11px;word-break:break-all;color:#A1A1AA;"></code></div>
      </div>
    </div>`;

  window.decodeJWT = function() {
    const token = document.getElementById('jwt-input').value.trim();
    const parts = token.split('.');
    if (parts.length !== 3) { alert('Token JWT inválido. Debe tener 3 partes separadas por puntos.'); return; }
    const decode = b64 => { try { return JSON.parse(atob(b64.replace(/-/g,'+').replace(/_/g,'/'))); } catch(e) { return b64; } };
    document.getElementById('jwt-header').textContent = JSON.stringify(decode(parts[0]), null, 2);
    document.getElementById('jwt-payload').textContent = JSON.stringify(decode(parts[1]), null, 2);
    document.getElementById('jwt-sig').textContent = parts[2];
    document.getElementById('jwt-result').classList.remove('hidden');
  };
}
