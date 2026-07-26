/** jwt-generator.js */
export function init() {
  const ALGORITHMS = ['HS256', 'HS384', 'HS512', 'none'];
  const DEFAULT_HEADER = { alg: 'HS256', typ: 'JWT' };
  const DEFAULT_PAYLOAD = { sub: '1234567890', name: 'Usuario Ejemplo', iat: Math.floor(Date.now() / 1000) };

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">JWT Token Generator</h1>
      <p>Genera tokens JWT de prueba con header y payload personalizados.</p>
    </header>
    <div class="glass-panel p-6 mb-4">
      <h3 style="font-size:0.9rem;" class="mb-3">HEADER</h3>
      <div class="grid gap-4 lg:grid-cols-2 mb-4">
        <div class="form-group">
          <label class="form-label">Algoritmo</label>
          <select id="jwt-alg" class="form-control">
            ${ALGORITHMS.map(a => `<option value="${a}" ${a === 'HS256' ? 'selected' : ''}>${a}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Tipo</label>
          <input id="jwt-typ" type="text" class="form-control" value="JWT">
        </div>
      </div>
      <h3 style="font-size:0.9rem;" class="mb-3">PAYLOAD</h3>
      <div id="jwt-claims" class="mb-4"></div>
      <button id="btn-add-claim" class="btn btn-sm btn-outline mb-4 ripple">+ Añadir Claim</button>
      <div class="form-group mb-4">
        <label class="form-label">Secreto (para algoritmos HS*)</label>
        <input id="jwt-secret" type="text" class="form-control" value="mi-secreto-secreto" style="font-family:var(--font-family-mono);font-size:13px;">
      </div>
      <button id="btn-generate" class="btn btn-primary ripple mb-4">Generar JWT</button>
      <div id="jwt-output" class="glass-panel p-4 mb-4" style="min-height:40px;">
        <span style="color:var(--color-text-muted);font-size:13px;">El token generado aparecerá aquí.</span>
      </div>
    </div>
    <div class="glass-panel p-6">
      <h3 style="font-size:0.9rem;" class="mb-3">DECODIFICAR JWT</h3>
      <div class="form-group mb-4">
        <label class="form-label">Pega un JWT para decodificar</label>
        <textarea id="jwt-decode-input" class="form-control" rows="3" placeholder="eyJhbGciOiJIUzI1NiIs..." style="font-family:var(--font-family-mono);font-size:12px;"></textarea>
      </div>
      <button id="btn-decode" class="btn btn-secondary ripple">Decodificar</button>
      <div id="jwt-decode-result" class="glass-panel p-4 mt-4" style="min-height:40px;">
        <span style="color:var(--color-text-muted);font-size:13px;">El resultado de la decodificación aparecerá aquí.</span>
      </div>
    </div>`;

  const claimsContainer = document.getElementById('jwt-claims');
  let claims = [
    { key: 'sub', value: '1234567890' },
    { key: 'name', value: 'Usuario Ejemplo' },
    { key: 'iat', value: String(Math.floor(Date.now() / 1000)) }
  ];

  function renderClaims() {
    claimsContainer.innerHTML = claims.map((c, i) => `
      <div class="grid gap-2 mb-2" style="grid-template-columns:1fr 2fr auto;">
        <input type="text" class="form-control claim-key" data-idx="${i}" value="${esc(c.key)}" placeholder="claim" style="font-size:13px;">
        <input type="text" class="form-control claim-val" data-idx="${i}" value="${esc(c.value)}" placeholder="valor" style="font-size:13px;">
        <button class="btn btn-sm btn-outline ripple btn-remove-claim" data-idx="${i}" style="color:#FCA5A5;border-color:rgba(252,165,165,0.3);">✕</button>
      </div>
    `).join('');

    claimsContainer.querySelectorAll('.claim-key').forEach(function (el) {
      el.addEventListener('input', function () { claims[parseInt(el.dataset.idx)].key = el.value; });
    });
    claimsContainer.querySelectorAll('.claim-val').forEach(function (el) {
      el.addEventListener('input', function () { claims[parseInt(el.dataset.idx)].value = el.value; });
    });
    claimsContainer.querySelectorAll('.btn-remove-claim').forEach(function (el) {
      el.addEventListener('click', function () {
        claims.splice(parseInt(el.dataset.idx), 1);
        renderClaims();
      });
    });
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function b64url(str) {
    return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function utf8ToB64(str) {
    return b64url(unescape(encodeURIComponent(str)));
  }

  function hmacSign(data, secret) {
    const enc = new TextEncoder();
    return crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
      .then(function (key) { return crypto.subtle.sign('HMAC', key, enc.encode(data)); })
      .then(function (sig) { return b64url(String.fromCharCode.apply(null, new Uint8Array(sig))); });
  }

  document.getElementById('btn-add-claim').addEventListener('click', function () {
    claims.push({ key: '', value: '' });
    renderClaims();
  });

  document.getElementById('btn-generate').addEventListener('click', async function () {
    const alg = document.getElementById('jwt-alg').value;
    const typ = document.getElementById('jwt-typ').value || 'JWT';
    const secret = document.getElementById('jwt-secret').value;

    const header = { alg: alg, typ: typ };
    const payload = {};
    claims.forEach(function (c) {
      if (c.key.trim()) {
        let val = c.value;
        if (/^\d+$/.test(val)) val = parseInt(val);
        payload[c.key.trim()] = val;
      }
    });

    const headerB64 = utf8ToB64(JSON.stringify(header));
    const payloadB64 = utf8ToB64(JSON.stringify(payload));

    if (alg === 'none') {
      const token = headerB64 + '.' + payloadB64 + '.';
      document.getElementById('jwt-output').innerHTML = `
        <div style="font-size:12px;color:var(--color-text-muted);margin-bottom:8px;">TOKEN GENERADO (sin firma)</div>
        <pre style="font-family:var(--font-family-mono);font-size:11px;word-break:break-all;white-space:pre-wrap;margin:0;">${esc(token)}</pre>
        <button class="btn btn-sm btn-outline ripple mt-2" onclick="navigator.clipboard.writeText('${esc(token)}')">Copiar</button>`;
      return;
    }

    try {
      const sigInput = headerB64 + '.' + payloadB64;
      const sig = await hmacSign(sigInput, secret);
      const token = sigInput + '.' + sig;
      document.getElementById('jwt-output').innerHTML = `
        <div style="font-size:12px;color:var(--color-text-muted);margin-bottom:8px;">TOKEN GENERADO</div>
        <pre style="font-family:var(--font-family-mono);font-size:11px;word-break:break-all;white-space:pre-wrap;margin:0;">${esc(token)}</pre>
        <button class="btn btn-sm btn-outline ripple mt-2" onclick="navigator.clipboard.writeText('${esc(token)}')">Copiar</button>`;
    } catch (e) {
      document.getElementById('jwt-output').innerHTML = '<span style="color:#FCA5A5;">Error al generar: ' + esc(e.message) + '</span>';
    }
  });

  document.getElementById('btn-decode').addEventListener('click', function () {
    const token = document.getElementById('jwt-decode-input').value.trim();
    const parts = token.split('.');
    if (parts.length < 2) {
      document.getElementById('jwt-decode-result').innerHTML = '<span style="color:#FCA5A5;">Token inválido. Debe tener al menos 2 partes.</span>';
      return;
    }
    function decodeB64(str) {
      try { return JSON.parse(decodeURIComponent(escape(atob(str.replace(/-/g, '+').replace(/_/g, '/'))))); }
      catch (e) { return str; }
    }
    const header = decodeB64(parts[0]);
    const payload = decodeB64(parts[1]);
    const sig = parts[2] || '(no presente)';
    document.getElementById('jwt-decode-result').innerHTML = `
      <div class="grid gap-4 lg:grid-cols-3">
        <div class="glass-panel p-3"><div style="font-size:11px;color:var(--color-text-muted);margin-bottom:4px;">HEADER</div><pre style="font-size:11px;font-family:var(--font-family-mono);margin:0;white-space:pre-wrap;">${esc(JSON.stringify(header, null, 2))}</pre></div>
        <div class="glass-panel p-3"><div style="font-size:11px;color:var(--color-text-muted);margin-bottom:4px;">PAYLOAD</div><pre style="font-size:11px;font-family:var(--font-family-mono);margin:0;white-space:pre-wrap;">${esc(JSON.stringify(payload, null, 2))}</pre></div>
        <div class="glass-panel p-3"><div style="font-size:11px;color:var(--color-text-muted);margin-bottom:4px;">FIRMA</div><code style="font-size:10px;word-break:break-all;">${esc(sig)}</code></div>
      </div>`;
  });

  renderClaims();
  console.log('JWT Token Generator initialized');
}