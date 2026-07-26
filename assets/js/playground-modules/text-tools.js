/**
 * text-tools.js
 * Herramientas de texto: Base64, URL Encode, Unicode, Hash, UUID, etc.
 * Usado por: base64, url, unicode, uuid playgrounds.
 */

export function render(pg, container) {
  const toolType = pg.id;

  if (toolType === 'base64') return renderBase64(pg, container);
  if (toolType === 'url') return renderUrl(pg, container);
  if (toolType === 'unicode') return renderUnicode(pg, container);
  if (toolType === 'uuid') return renderUuid(pg, container);
  if (toolType === 'jwt') return renderJwt(pg, container);

  return renderGeneric(pg, container);
}

function renderGeneric(pg, container) {
  container.innerHTML = buildShell(pg);
  const editor = document.getElementById('pg-text-editor');
  const output = document.getElementById('pg-text-output');
  editor.value = pg.defaultCode || '';
  document.getElementById('pg-text-action').addEventListener('click', () => { output.textContent = editor.value; });
}

function buildShell(pg) {
  return `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category || 'Utilities'}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="pg-text-tools">
      <div class="playground-toolbar">
        <div class="playground-toolbar-left">
          <button class="btn btn-primary btn-sm" id="pg-text-action">Procesar</button>
          <button class="btn btn-outline btn-sm" id="pg-text-clear">Limpiar</button>
        </div>
        <div class="playground-toolbar-right">
          <button class="btn btn-outline btn-sm" id="pg-text-copy">Copiar</button>
        </div>
      </div>
      <div class="playground-split">
        <div class="playground-editor-pane">
          <div class="playground-pane-header"><span>Entrada</span></div>
          <textarea class="playground-textarea" id="pg-text-editor" spellcheck="false" placeholder="Escribe o pega texto..."></textarea>
        </div>
        <div class="playground-result-pane">
          <div class="playground-pane-header"><span>Resultado</span><button class="btn btn-outline btn-sm" id="pg-text-copy-result" style="padding:2px 8px;font-size:11px;">Copiar</button></div>
          <div class="playground-result-output" id="pg-text-output">El resultado aparecera aqui.</div>
        </div>
      </div>
    </div>
  `;
}

function renderBase64(pg, container) {
  container.innerHTML = `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="pg-text-tools">
      <div class="playground-toolbar">
        <div class="playground-toolbar-left">
          <button class="btn btn-primary btn-sm" id="pg-b64-encode">Codificar</button>
          <button class="btn btn-outline btn-sm" id="pg-b64-decode">Decodificar</button>
          <button class="btn btn-outline btn-sm" id="pg-b64-clear">Limpiar</button>
        </div>
        <div class="playground-toolbar-right">
          <button class="btn btn-outline btn-sm" id="pg-b64-copy">Copiar</button>
        </div>
      </div>
      <div class="playground-split">
        <div class="playground-editor-pane">
          <div class="playground-pane-header"><span>Texto plano</span></div>
          <textarea class="playground-textarea" id="pg-b64-input" spellcheck="false" placeholder="Texto a codificar/decodificar...">${escapeHtml(pg.defaultCode || '')}</textarea>
        </div>
        <div class="playground-result-pane">
          <div class="playground-pane-header"><span>Base64</span><button class="btn btn-outline btn-sm" id="pg-b64-copy-out" style="padding:2px 8px;font-size:11px;">Copiar</button></div>
          <textarea class="playground-textarea" id="pg-b64-output" spellcheck="false" placeholder="Resultado Base64..."></textarea>
        </div>
      </div>
    </div>
  `;

  const input = document.getElementById('pg-b64-input');
  const output = document.getElementById('pg-b64-output');

  document.getElementById('pg-b64-encode').addEventListener('click', () => {
    try { output.value = btoa(unescape(encodeURIComponent(input.value))); } catch (e) { output.value = 'Error: ' + e.message; }
  });
  document.getElementById('pg-b64-decode').addEventListener('click', () => {
    try { output.value = decodeURIComponent(escape(atob(output.value || input.value))); } catch (e) { output.value = 'Error: ' + e.message; }
  });
  document.getElementById('pg-b64-clear').addEventListener('click', () => { input.value = ''; output.value = ''; });
  document.getElementById('pg-b64-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(input.value); if (window.showToast) window.showToast('Copiado', 'success'); } catch {} });
  document.getElementById('pg-b64-copy-out').addEventListener('click', async () => { try { await navigator.clipboard.writeText(output.value); if (window.showToast) window.showToast('Copiado', 'success'); } catch {} });

  input.addEventListener('input', () => {
    try { output.value = btoa(unescape(encodeURIComponent(input.value))); } catch {}
    try { localStorage.setItem(`pg-${pg.slug}`, input.value); } catch {}
  });

  const saved = localStorage.getItem(`pg-${pg.slug}`);
  if (saved) { input.value = saved; try { output.value = btoa(unescape(encodeURIComponent(saved))); } catch {} }
}

function renderUrl(pg, container) {
  container.innerHTML = `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="pg-text-tools">
      <div class="playground-toolbar">
        <div class="playground-toolbar-left">
          <button class="btn btn-primary btn-sm" id="pg-url-encode">Encode</button>
          <button class="btn btn-outline btn-sm" id="pg-url-decode">Decode</button>
        </div>
        <div class="playground-toolbar-right">
          <button class="btn btn-outline btn-sm" id="pg-url-copy">Copiar</button>
        </div>
      </div>
      <div class="playground-split">
        <div class="playground-editor-pane">
          <div class="playground-pane-header"><span>URL</span></div>
          <textarea class="playground-textarea" id="pg-url-input" spellcheck="false" placeholder="URL a codificar/decodificar...">${escapeHtml(pg.defaultCode || 'https://ejemplo.com/buscar?q=hola mundo&lang=es&tag=web dev')}</textarea>
        </div>
        <div class="playground-result-pane">
          <div class="playground-pane-header"><span>Resultado</span><button class="btn btn-outline btn-sm" id="pg-url-copy-out" style="padding:2px 8px;font-size:11px;">Copiar</button></div>
          <textarea class="playground-textarea" id="pg-url-output" spellcheck="false"></textarea>
        </div>
      </div>
    </div>
  `;

  const input = document.getElementById('pg-url-input');
  const output = document.getElementById('pg-url-output');

  document.getElementById('pg-url-encode').addEventListener('click', () => { output.value = encodeURIComponent(input.value); });
  document.getElementById('pg-url-decode').addEventListener('click', () => { try { output.value = decodeURIComponent(output.value || input.value); } catch (e) { output.value = 'Error: ' + e.message; } });
  document.getElementById('pg-url-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(output.value || input.value); if (window.showToast) window.showToast('Copiado', 'success'); } catch {} });
  document.getElementById('pg-url-copy-out').addEventListener('click', async () => { try { await navigator.clipboard.writeText(output.value); if (window.showToast) window.showToast('Copiado', 'success'); } catch {} });
}

function renderUnicode(pg, container) {
  container.innerHTML = `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="pg-text-tools">
      <div class="playground-toolbar">
        <div class="playground-toolbar-left">
          <button class="btn btn-primary btn-sm" id="pg-uni-analyze">Analizar</button>
          <button class="btn btn-outline btn-sm" id="pg-uni-toEscape">A Escape</button>
          <button class="btn btn-outline btn-sm" id="pg-uni-fromEscape">Desde Escape</button>
        </div>
        <div class="playground-toolbar-right">
          <button class="btn btn-outline btn-sm" id="pg-uni-copy">Copiar</button>
        </div>
      </div>
      <div class="playground-split">
        <div class="playground-editor-pane">
          <div class="playground-pane-header"><span>Texto</span></div>
          <textarea class="playground-textarea" id="pg-uni-input" spellcheck="false" placeholder="Escribe texto con caracteres Unicode...">${escapeHtml(pg.defaultCode || 'Hola Mundo! Emojis: \ud83d\ude00 \ud83d\ude80 \u2764 Latin: \u00e9 \u00f1 \u00fc Japones: \u3053\u3093\u306b\u3061\u306f')}</textarea>
        </div>
        <div class="playground-result-pane">
          <div class="playground-pane-header"><span>Analisis</span><button class="btn btn-outline btn-sm" id="pg-uni-copy-out" style="padding:2px 8px;font-size:11px;">Copiar</button></div>
          <div class="playground-result-output" id="pg-uni-output"></div>
        </div>
      </div>
    </div>
  `;

  const input = document.getElementById('pg-uni-input');
  const output = document.getElementById('pg-uni-output');

  function analyze() {
    const text = input.value;
    const chars = [...text];
    let html = `<div class="pg-uni-stats">Total caracteres: ${chars.length} | Bytes UTF-8: ${new TextEncoder().encode(text).length} | Code points: ${[...text].length}</div>\n\n`;
    html += '<table class="pg-uni-table"><thead><tr><th>Char</th><th>Code Point</th><th>UTF-16</th><th>UTF-8 Bytes</th><th>Categoria</th></tr></thead><tbody>';
    chars.forEach(ch => {
      const cp = ch.codePointAt(0);
      const hex = cp.toString(16).toUpperCase().padStart(4, '0');
      const utf8 = [...new TextEncoder().encode(ch)].map(b => '0x' + b.toString(16).padStart(2, '0')).join(' ');
      const cat = getUnicodeCategory(cp);
      html += `<tr><td class="pg-uni-char">${ch}</td><td>U+${hex}</td><td>0x${cp.toString(16).toUpperCase()}</td><td>${utf8}</td><td>${cat}</td></tr>`;
    });
    html += '</tbody></table>';
    output.innerHTML = html;
  }

  function getUnicodeCategory(cp) {
    if (cp >= 0x41 && cp <= 0x5A || cp >= 0x61 && cp <= 0x7A) return 'Latin Letter';
    if (cp >= 0x30 && cp <= 0x39) return 'Digit';
    if (cp >= 0x3040 && cp <= 0x309F) return 'Hiragana';
    if (cp >= 0x30A0 && cp <= 0x30FF) return 'Katakana';
    if (cp >= 0x4E00 && cp <= 0x9FFF) return 'CJK';
    if (cp >= 0x1F600 && cp <= 0x1F64F) return 'Emoji';
    if (cp >= 0x1F300 && cp <= 0x1F5FF) return 'Emoji';
    if (cp >= 0x2600 && cp <= 0x26FF) return 'Symbol';
    if (cp >= 0x2000 && cp <= 0x206F) return 'Punctuation';
    if (cp < 0x80) return 'ASCII';
    return 'Other';
  }

  document.getElementById('pg-uni-analyze').addEventListener('click', analyze);
  document.getElementById('pg-uni-toEscape').addEventListener('click', () => {
    output.textContent = [...input.value].map(ch => '\\u' + ch.codePointAt(0).toString(16).padStart(4, '0')).join('');
  });
  document.getElementById('pg-uni-fromEscape').addEventListener('click', () => {
    try { output.textContent = input.value.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16))); } catch (e) { output.textContent = 'Error: ' + e.message; }
  });
  document.getElementById('pg-uni-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(output.textContent); if (window.showToast) window.showToast('Copiado', 'success'); } catch {} });
  document.getElementById('pg-uni-copy-out').addEventListener('click', async () => { try { await navigator.clipboard.writeText(output.textContent); if (window.showToast) window.showToast('Copiado', 'success'); } catch {} });

  analyze();
}

function renderUuid(pg, container) {
  container.innerHTML = `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="pg-text-tools">
      <div class="playground-toolbar">
        <div class="playground-toolbar-left">
          <button class="btn btn-primary btn-sm" id="pg-uuid-gen">Generar</button>
          <button class="btn btn-outline btn-sm" id="pg-uuid-gen5">Generar x5</button>
          <button class="btn btn-outline btn-sm" id="pg-uuid-gen10">Generar x10</button>
          <button class="btn btn-outline btn-sm" id="pg-uuid-validate">Validar</button>
          <button class="btn btn-outline btn-sm" id="pg-uuid-clear">Limpiar</button>
        </div>
        <div class="playground-toolbar-right">
          <button class="btn btn-outline btn-sm" id="pg-uuid-copy">Copiar</button>
        </div>
      </div>
      <div class="pg-uuid-section">
        <label>UUID a validar:</label>
        <input type="text" class="pg-input pg-uuid-input" id="pg-uuid-input" placeholder="Pega un UUID para validarlo..." value="">
      </div>
      <div class="pg-uuid-result" id="pg-uuid-result"></div>
      <div class="pg-uuid-output-area">
        <div class="playground-pane-header">
          <span>UUIDs generados</span>
          <span id="pg-uuid-count" class="text-muted">0 UUIDs</span>
        </div>
        <div class="playground-result-output" id="pg-uuid-output" style="min-height:200px;">Haz clic en "Generar" para crear UUIDs.</div>
      </div>
      <div class="pg-uuid-info">
        <h4>Versiones soportadas</h4>
        <div class="pg-uuid-versions">
          <div class="pg-uuid-ver"><strong>v1</strong> - Basado en timestamp y MAC</div>
          <div class="pg-uuid-ver"><strong>v4</strong> - Aleatorio (recomendado)</div>
          <div class="pg-uuid-ver"><strong>v7</strong> - Basado en timestamp (sortable)</div>
        </div>
      </div>
    </div>
  `;

  const output = document.getElementById('pg-uuid-output');
  const countEl = document.getElementById('pg-uuid-count');
  let uuids = [];

  function genV4() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }

  function genV1() {
    const t = Date.now();
    const tHex = t.toString(16).padStart(12, '0');
    const clockSeq = Math.random() * 0x3FFF | 0;
    return `${tHex.slice(4, 12)}-${tHex.slice(0, 4)}-1${tHex.slice(0, 3)}-${((clockSeq >> 8) | 0x80).toString(16)}${(clockSeq & 0xFF).toString(16).padStart(2, '0')}-${(Math.random() * 0xFFFFFFFFFFFF | 0).toString(16).padStart(12, '0')}`;
  }

  function genV7() {
    const t = Date.now();
    const tHex = t.toString(16).padStart(12, '0');
    const rand = (Math.random() * 0xFFFFFFFFFFFF | 0).toString(16).padStart(12, '0');
    return `${tHex.slice(0, 8)}-7${tHex.slice(8, 12)}-${rand.slice(0, 4)}-${(parseInt(rand.slice(4, 6), 16) & 0x3F | 0x80).toString(16)}${rand.slice(6, 8)}-${rand.slice(8, 12)}`;
  }

  function validateUuid(uuid) {
    const re = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!re.test(uuid)) return { valid: false, reason: 'Formato invalido' };
    const version = parseInt(uuid[14], 16);
    return { valid: true, version, variant: parseInt(uuid[19], 16) >= 8 ? 'RFC 4122' : 'NCES' };
  }

  function renderUuids() {
    output.innerHTML = uuids.map(u => `<div class="pg-uuid-row"><code>${u}</code><button class="btn btn-outline btn-sm pg-uuid-copy-one" data-uuid="${u}" style="padding:1px 6px;font-size:11px;">Copiar</button></div>`).join('');
    countEl.textContent = `${uuids.length} UUIDs`;
    output.querySelectorAll('.pg-uuid-copy-one').forEach(btn => {
      btn.addEventListener('click', async () => { try { await navigator.clipboard.writeText(btn.dataset.uuid); if (window.showToast) window.showToast('UUID copiado', 'success'); } catch {} });
    });
  }

  document.getElementById('pg-uuid-gen').addEventListener('click', () => { uuids = [genV4()]; renderUuids(); });
  document.getElementById('pg-uuid-gen5').addEventListener('click', () => { uuids = Array.from({ length: 5 }, genV4); renderUuids(); });
  document.getElementById('pg-uuid-gen10').addEventListener('click', () => { uuids = Array.from({ length: 10 }, genV4); renderUuids(); });
  document.getElementById('pg-uuid-validate').addEventListener('click', () => {
    const val = document.getElementById('pg-uuid-input').value.trim();
    const resultEl = document.getElementById('pg-uuid-result');
    if (!val) { resultEl.innerHTML = '<span class="text-muted">Ingresa un UUID para validar.</span>'; return; }
    const result = validateUuid(val);
    if (result.valid) {
      resultEl.innerHTML = `<span class="pg-uuid-valid">UUID valido - Version ${result.version} (${result.variant})</span>`;
    } else {
      resultEl.innerHTML = `<span class="pg-uuid-invalid">UUID invalido: ${result.reason}</span>`;
    }
  });
  document.getElementById('pg-uuid-clear').addEventListener('click', () => { uuids = []; renderUuids(); document.getElementById('pg-uuid-result').innerHTML = ''; });
  document.getElementById('pg-uuid-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(uuids.join('\n')); if (window.showToast) window.showToast('UUIDs copiados', 'success'); } catch {} });
}

function renderJwt(pg, container) {
  container.innerHTML = `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="pg-text-tools">
      <div class="playground-toolbar">
        <div class="playground-toolbar-left">
          <button class="btn btn-primary btn-sm" id="pg-jwt-decode">Decodificar</button>
          <button class="btn btn-outline btn-sm" id="pg-jwt-clear">Limpiar</button>
        </div>
        <div class="playground-toolbar-right">
          <button class="btn btn-outline btn-sm" id="pg-jwt-copy">Copiar</button>
        </div>
      </div>
      <div class="pg-jwt-token-input">
        <label>Token JWT:</label>
        <textarea class="playground-textarea" id="pg-jwt-input" style="height:80px;font-size:11px;" spellcheck="false" placeholder="Pega un token JWT aqui...">${escapeHtml(pg.defaultCode || '')}</textarea>
      </div>
      <div class="pg-jwt-status" id="pg-jwt-status"></div>
      <div class="pg-jwt-panels">
        <div class="pg-jwt-panel">
          <div class="playground-pane-header"><span>Header</span></div>
          <pre class="playground-code-block pg-jwt-block" id="pg-jwt-header"></pre>
        </div>
        <div class="pg-jwt-panel">
          <div class="playground-pane-header"><span>Payload / Claims</span></div>
          <pre class="playground-code-block pg-jwt-block" id="pg-jwt-payload"></pre>
        </div>
        <div class="pg-jwt-panel">
          <div class="playground-pane-header"><span>Signature</span></div>
          <pre class="playground-code-block pg-jwt-block" id="pg-jwt-sig"></pre>
        </div>
      </div>
    </div>
  `;

  function decodeJwt() {
    const token = document.getElementById('pg-jwt-input').value.trim();
    const statusEl = document.getElementById('pg-jwt-status');
    const headerEl = document.getElementById('pg-jwt-header');
    const payloadEl = document.getElementById('pg-jwt-payload');
    const sigEl = document.getElementById('pg-jwt-sig');

    if (!token) { statusEl.textContent = ''; headerEl.textContent = ''; payloadEl.textContent = ''; sigEl.textContent = ''; return; }

    const parts = token.split('.');
    if (parts.length !== 3) { statusEl.className = 'pg-jwt-status pg-jwt-invalid'; statusEl.textContent = 'Token invalido: se esperan 3 partes separadas por "."'; headerEl.textContent = ''; payloadEl.textContent = ''; sigEl.textContent = ''; return; }

    try {
      const header = JSON.parse(atob(parts[0].replace(/-/g, '+').replace(/_/g, '/')));
      const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));

      statusEl.className = 'pg-jwt-status pg-jwt-valid';
      let statusText = 'Token JWT valido';
      if (payload.exp) {
        const expDate = new Date(payload.exp * 1000);
        const now = new Date();
        if (expDate < now) statusText += ' | EXPIRADO';
        else statusText += ` | Expira: ${expDate.toLocaleString('es-ES')}`;
      }
      if (payload.iat) statusText += ` | Emitido: ${new Date(payload.iat * 1000).toLocaleString('es-ES')}`;
      statusEl.textContent = statusText;

      headerEl.textContent = JSON.stringify(header, null, 2);
      payloadEl.textContent = JSON.stringify(payload, null, 2);
      sigEl.textContent = parts[2];
    } catch (e) {
      statusEl.className = 'pg-jwt-status pg-jwt-invalid';
      statusEl.textContent = 'Error decodificando: ' + e.message;
      headerEl.textContent = ''; payloadEl.textContent = ''; sigEl.textContent = '';
    }
  }

  document.getElementById('pg-jwt-decode').addEventListener('click', decodeJwt);
  document.getElementById('pg-jwt-clear').addEventListener('click', () => {
    document.getElementById('pg-jwt-input').value = '';
    document.getElementById('pg-jwt-header').textContent = '';
    document.getElementById('pg-jwt-payload').textContent = '';
    document.getElementById('pg-jwt-sig').textContent = '';
    document.getElementById('pg-jwt-status').textContent = '';
  });
  document.getElementById('pg-jwt-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(document.getElementById('pg-jwt-payload').textContent); if (window.showToast) window.showToast('Payload copiado', 'success'); } catch {}
  });

  if (document.getElementById('pg-jwt-input').value.trim()) decodeJwt();
}

function escapeHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
