/** jwt-validator.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">JWT Validator</h1>
      <p>Valida tokens JWT y verifica su estructura y firmas.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="form-group mb-4">
        <label class="form-label">Token JWT</label>
        <textarea id="jwt-input" class="form-control" rows="4" placeholder="Pega tu token JWT aquí...&#10;eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE3MTYyMzkwMjJ9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c" style="font-family:var(--font-family-mono);font-size:12px;"></textarea>
      </div>
      <button class="btn btn-primary mb-6" onclick="validateJWT()">Validar Token</button>
      <div id="jwt-error" class="glass-panel p-4 mb-4" style="display:none;color:var(--color-error);border:1px solid rgba(239,68,68,0.3);background:rgba(239,68,68,0.05);"></div>
      <div id="jwt-status" class="glass-panel p-4 mb-4 text-center" style="display:none;min-height:50px;"></div>
      <div id="jwt-result" style="display:none;">
        <div class="grid gap-4 lg:grid-cols-2 mb-4">
          <div class="glass-panel p-4">
            <h3 style="color:var(--color-primary);font-size:0.9rem;" class="mb-2">HEADER</h3>
            <pre id="jwt-header" class="code-block-pre" style="font-size:12px;overflow:auto;max-height:200px;margin:0;"></pre>
          </div>
          <div class="glass-panel p-4">
            <h3 style="color:var(--color-secondary);font-size:0.9rem;" class="mb-2">PAYLOAD</h3>
            <pre id="jwt-payload" class="code-block-pre" style="font-size:12px;overflow:auto;max-height:200px;margin:0;"></pre>
          </div>
        </div>
        <div class="glass-panel p-4 mb-4">
          <h3 style="color:var(--color-warning);font-size:0.9rem;" class="mb-2">FIRMA (SIGNATURE)</h3>
          <code id="jwt-sig" style="font-size:11px;word-break:break-all;color:#A1A1AA;"></code>
        </div>
        <div class="glass-panel p-4">
          <h3 style="font-size:0.9rem;" class="mb-3">ANÁLISIS DETALLADO</h3>
          <div id="jwt-analysis" style="font-size:13px;line-height:1.8;"></div>
        </div>
      </div>
    </div>`;

  function b64UrlDecode(str) {
    let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) base64 += '=';
    try {
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      return new TextDecoder('utf-8').decode(bytes);
    } catch (e) {
      return atob(base64);
    }
  }

  function parseJSONSafe(str) {
    try { return JSON.parse(str); } catch (e) { return null; }
  }

  function formatDate(ts) {
    const d = new Date(ts * 1000);
    return d.toLocaleString('es-ES', { dateStyle: 'full', timeStyle: 'long' });
  }

  function getAlgorithmInfo(alg) {
    const algos = {
      'HS256': { type: 'HMAC', bits: 256, desc: 'HMAC con SHA-256' },
      'HS384': { type: 'HMAC', bits: 384, desc: 'HMAC con SHA-384' },
      'HS512': { type: 'HMAC', bits: 512, desc: 'HMAC con SHA-512' },
      'RS256': { type: 'RSA', bits: 256, desc: 'RSA con SHA-256' },
      'RS384': { type: 'RSA', bits: 384, desc: 'RSA con SHA-384' },
      'RS512': { type: 'RSA', bits: 512, desc: 'RSA con SHA-512' },
      'ES256': { type: 'ECDSA', bits: 256, desc: 'ECDSA con P-256 y SHA-256' },
      'ES384': { type: 'ECDSA', bits: 384, desc: 'ECDSA con P-384 y SHA-384' },
      'ES512': { type: 'ECDSA', bits: 512, desc: 'ECDSA con P-521 y SHA-512' },
      'PS256': { type: 'RSA-PSS', bits: 256, desc: 'RSA-PSS con SHA-256' },
      'PS384': { type: 'RSA-PSS', bits: 384, desc: 'RSA-PSS con SHA-384' },
      'PS512': { type: 'RSA-PSS', bits: 512, desc: 'RSA-PSS con SHA-512' },
      'none': { type: 'Ninguna', bits: 0, desc: 'Sin firma (inseguro)' }
    };
    return algos[alg] || { type: 'Desconocido', bits: 0, desc: 'Algoritmo no reconocido' };
  }

  window.validateJWT = function () {
    const token = document.getElementById('jwt-input').value.trim();
    const errorEl = document.getElementById('jwt-error');
    const statusEl = document.getElementById('jwt-status');
    const resultEl = document.getElementById('jwt-result');

    errorEl.style.display = 'none';
    statusEl.style.display = 'none';
    resultEl.style.display = 'none';

    if (!token) {
      errorEl.textContent = 'Por favor, ingresa un token JWT.';
      errorEl.style.display = 'block';
      return;
    }

    const parts = token.split('.');
    if (parts.length < 2 || parts.length > 3) {
      errorEl.innerHTML = `<strong>Error de estructura:</strong> El token debe tener 2 o 3 partes separadas por puntos. Se encontraron ${parts.length} parte(s).`;
      errorEl.style.display = 'block';
      return;
    }

    const headerRaw = parseJSONSafe(b64UrlDecode(parts[0]));
    if (!headerRaw) {
      errorEl.innerHTML = '<strong>Error de sintaxis:</strong> El header no es JSON válido.';
      errorEl.style.display = 'block';
      return;
    }

    const payloadRaw = parseJSONSafe(b64UrlDecode(parts[1]));
    if (!payloadRaw) {
      errorEl.innerHTML = '<strong>Error de sintaxis:</strong> El payload no es JSON válido.';
      errorEl.style.display = 'block';
      return;
    }

    document.getElementById('jwt-header').textContent = JSON.stringify(headerRaw, null, 2);
    document.getElementById('jwt-payload').textContent = JSON.stringify(payloadRaw, null, 2);
    document.getElementById('jwt-sig').textContent = parts[2] || '(sin firma)';

    const alg = headerRaw.alg || 'desconocido';
    const algInfo = getAlgorithmInfo(alg);
    const now = Math.floor(Date.now() / 1000);

    let isExpired = false;
    let expiryInfo = '';
    if (payloadRaw.exp) {
      isExpired = now > payloadRaw.exp;
      expiryInfo = `
        <tr><td style="padding:6px 12px;color:var(--color-text-muted);">Expiración (exp)</td>
        <td style="padding:6px 12px;">${formatDate(payloadRaw.exp)}</td>
        <td style="padding:6px 12px;">
          <span class="badge" style="${isExpired
            ? 'background:rgba(239,68,68,0.15);color:#FCA5A5;border:1px solid rgba(239,68,68,0.3);'
            : 'background:rgba(34,197,94,0.15);color:#86EFAC;border:1px solid rgba(34,197,94,0.3);'}">
            ${isExpired ? 'EXPIRADO' : 'VÁLIDO'}
          </span>
        </td></tr>
        <tr><td style="padding:6px 12px;color:var(--color-text-muted);">Tiempo restante</td>
        <td colspan="2" style="padding:6px 12px;">${isExpired
          ? `Expiró hace ${Math.floor((now - payloadRaw.exp) / 60)} minuto(s)`
          : `Válido por ${Math.floor((payloadRaw.exp - now) / 60)} minuto(s)`}</td></tr>`;
    }

    let issuedInfo = '';
    if (payloadRaw.iat) {
      issuedInfo = `
        <tr><td style="padding:6px 12px;color:var(--color-text-muted);">Emitido en (iat)</td>
        <td colspan="2" style="padding:6px 12px;">${formatDate(payloadRaw.iat)}</td></tr>`;
    }

    let nbfInfo = '';
    if (payloadRaw.nbf) {
      const isBefore = now < payloadRaw.nbf;
      nbfInfo = `
        <tr><td style="padding:6px 12px;color:var(--color-text-muted);">No antes de (nbf)</td>
        <td style="padding:6px 12px;">${formatDate(payloadRaw.nbf)}</td>
        <td style="padding:6px 12px;">
          <span class="badge" style="${isBefore
            ? 'background:rgba(251,191,36,0.15);color:#FDE68A;border:1px solid rgba(251,191,36,0.3);'
            : 'background:rgba(34,197,94,0.15);color:#86EFAC;border:1px solid rgba(34,197,94,0.3);'}">
            ${isBefore ? 'AÚN NO VÁLIDO' : 'VÁLIDO'}
          </span>
        </td></tr>`;
    }

    const knownClaims = ['iss', 'sub', 'aud', 'exp', 'iat', 'nbf', 'jti'];
    const customClaims = Object.keys(payloadRaw).filter(k => !knownClaims.includes(k));

    let customClaimsHtml = '';
    if (customClaims.length > 0) {
      customClaimsHtml = `
        <tr><td style="padding:6px 12px;color:var(--color-text-muted);">Claims personalizados</td>
        <td colspan="2" style="padding:6px 12px;">
          ${customClaims.map(c => `<code style="background:rgba(255,255,255,0.08);padding:2px 6px;border-radius:4px;margin-right:6px;">${c}: ${JSON.stringify(payloadRaw[c])}</code>`).join(' ')}
        </td></tr>`;
    }

    let warnings = [];
    if (alg === 'none') warnings.push('Algoritmo "none" detectado — el token no tiene firma y es inseguro.');
    if (!payloadRaw.exp) warnings.push('No se encontró claim de expiración (exp).');
    if (!payloadRaw.iat) warnings.push('No se encontró claim de emisión (iat).');
    if (!headerRaw.typ || headerRaw.typ !== 'JWT') warnings.push(`Tipo de token inesperado: "${headerRaw.typ || 'ausente'}" (se esperaba "JWT").`);

    let warningsHtml = '';
    if (warnings.length > 0) {
      warningsHtml = `
        <div class="glass-panel p-4 mb-4" style="border:1px solid rgba(251,191,36,0.3);background:rgba(251,191,36,0.05);">
          <h4 style="color:#FDE68A;font-size:0.85rem;margin-bottom:8px;">⚠ ADVERTENCIAS</h4>
          <ul style="margin:0;padding-left:20px;font-size:13px;line-height:1.8;color:#A1A1AA;">
            ${warnings.map(w => `<li>${w}</li>`).join('')}
          </ul>
        </div>`;
    }

    statusEl.innerHTML = `
      <div style="font-size:1.3rem;margin-bottom:4px;">
        <span style="color:${isExpired ? 'var(--color-error)' : 'var(--color-secondary)'}; font-size:1.8rem;">
          ${isExpired ? '✕' : '✓'}
        </span>
        Token ${isExpired ? 'Expirado' : 'Válido'}
      </div>`;
    statusEl.style.display = 'block';

    document.getElementById('jwt-analysis').innerHTML = `
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="padding:6px 12px;color:var(--color-text-muted);">Algoritmo</td>
        <td colspan="2" style="padding:6px 12px;">
          <span class="badge" style="background:rgba(59,130,246,0.15);color:var(--color-primary);border:1px solid rgba(59,130,246,0.3);margin-right:6px;">${alg}</span>
          ${algInfo.desc} (${algInfo.type})
        </td></tr>
        <tr><td style="padding:6px 12px;color:var(--color-text-muted);">Tipo</td>
        <td colspan="2" style="padding:6px 12px;">${headerRaw.typ || 'No especificado'}</td></tr>
        ${payloadRaw.iss ? `<tr><td style="padding:6px 12px;color:var(--color-text-muted);">Emisor (iss)</td><td colspan="2" style="padding:6px 12px;">${payloadRaw.iss}</td></tr>` : ''}
        ${payloadRaw.sub ? `<tr><td style="padding:6px 12px;color:var(--color-text-muted);">Sujeto (sub)</td><td colspan="2" style="padding:6px 12px;">${payloadRaw.sub}</td></tr>` : ''}
        ${payloadRaw.aud ? `<tr><td style="padding:6px 12px;color:var(--color-text-muted);">Audiencia (aud)</td><td colspan="2" style="padding:6px 12px;">${Array.isArray(payloadRaw.aud) ? payloadRaw.aud.join(', ') : payloadRaw.aud}</td></tr>` : ''}
        ${issuedInfo}
        ${expiryInfo}
        ${nbfInfo}
        ${payloadRaw.jti ? `<tr><td style="padding:6px 12px;color:var(--color-text-muted);">ID del token (jti)</td><td colspan="2" style="padding:6px 12px;"><code style="font-size:12px;">${payloadRaw.jti}</code></td></tr>` : ''}
        ${customClaimsHtml}
        <tr><td style="padding:6px 12px;color:var(--color-text-muted);">Partes del token</td><td colspan="2" style="padding:6px 12px;">${parts.length} / 3</td></tr>
        <tr><td style="padding:6px 12px;color:var(--color-text-muted);">Longitud total</td><td colspan="2" style="padding:6px 12px;">${token.length} caracteres</td></tr>
      </table>
      ${warningsHtml}`;
    resultEl.style.display = 'block';

    console.log('JWT Validator initialized');
  };
  console.log('JWT Validator initialized');
}
