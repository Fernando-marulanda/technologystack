/**
 * jwt-encoder.js
 * Codifica payloads en tokens JWT con un secret dado.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">JWT Encoder</h1><p>Codifica payloads JSON en tokens JWT HMAC-SHA256.</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">Header (JSON)</label>
        <textarea id="jwte-header" class="form-control" rows="3" style="font-family:var(--font-family-mono);font-size:13px;">{"alg":"HS256","typ":"JWT"}</textarea>
      </div>
      <div class="form-group mb-4">
        <label class="form-label">Payload (JSON)</label>
        <textarea id="jwte-payload" class="form-control" rows="5" style="font-family:var(--font-family-mono);font-size:13px;">{"sub":"1234567890","name":"Technology Stack","iat":1700000000}</textarea>
      </div>
      <div class="form-group mb-6">
        <label class="form-label">Secret / Clave</label>
        <input type="text" id="jwte-secret" class="form-control" placeholder="Tu secreto HMAC aquí..." value="techstack-secret">
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary" onclick="jwteEncode()">Codificar</button>
        <button class="btn btn-outline" onclick="jwteSample()">Ejemplo</button>
      </div>
      <div class="form-group">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">Token JWT</label>
          <button class="btn btn-sm btn-secondary" onclick="jwteCopy()">Copiar</button>
        </div>
        <textarea id="jwte-output" class="form-control" rows="4" readonly style="font-family:var(--font-family-mono);font-size:12px;word-break:break-all;background:rgba(0,0,0,0.2);"></textarea>
      </div>
    </div>`;

  window.jwteEncode = async () => {
    try {
      const header = JSON.parse(document.getElementById('jwte-header').value);
      const payload = JSON.parse(document.getElementById('jwte-payload').value);
      const secret = document.getElementById('jwte-secret').value;
      if (!secret) throw new Error('Ingresa un secreto');

      const enc = base64UrlEncode(JSON.stringify(header));
      const pay = base64UrlEncode(JSON.stringify(payload));
      const sigInput = enc + '.' + pay;

      const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
      const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(sigInput));
      const signature = base64UrlEncode(String.fromCharCode(...new Uint8Array(sig)));

      document.getElementById('jwte-output').value = sigInput + '.' + signature;
    } catch (e) {
      document.getElementById('jwte-output').value = 'Error: ' + e.message;
    }
  };

  window.jwteSample = () => {
    document.getElementById('jwte-payload').value = JSON.stringify({
      sub: "1234567890", name: "Technology Stack", admin: true, iat: Math.floor(Date.now() / 1000)
    }, null, 2);
  };

  window.jwteCopy = async () => {
    const v = document.getElementById('jwte-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };

  function base64UrlEncode(str) {
    return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
}
