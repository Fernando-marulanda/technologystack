/**
 * url-parser.js
 * Descompone URLs en sus componentes individuales.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">URL Parser</h1><p>Descompone URLs en sus componentes individuales.</p></header>
    <div class="glass-panel p-6">
      <div class="form-group mb-4">
        <label class="form-label">URL de Entrada</label>
        <div class="flex gap-2">
          <input id="url-parser-input" class="form-control form-control-sans" placeholder="https://ejemplo.com:8080/ruta/archivo?q=busqueda&lang=es#seccion" style="flex:1;">
          <button id="url-parser-parse" class="btn btn-primary">Analizar</button>
          <button id="url-parser-clear" class="btn btn-outline">Limpiar</button>
        </div>
      </div>
      <div id="url-parser-error" class="mb-4" style="display:none;color:var(--color-error);"></div>
      <div id="url-parser-result" class="hidden">
        <div class="grid gap-4 lg:grid-cols-2 mb-4">
          <div class="glass-panel p-4">
            <h3 class="form-label" style="margin-bottom:8px;">Protocolo</h3>
            <div class="flex items-center gap-2">
              <span id="url-proto" class="badge badge-primary"></span>
              <button class="btn btn-sm btn-outline" onclick="urlCopyPart('proto')">Copiar</button>
            </div>
          </div>
          <div class="glass-panel p-4">
            <h3 class="form-label" style="margin-bottom:8px;">Hostname</h3>
            <div class="flex items-center gap-2">
              <span id="url-hostname" class="badge badge-primary" style="font-size:14px;"></span>
              <button class="btn btn-sm btn-outline" onclick="urlCopyPart('hostname')">Copiar</button>
            </div>
          </div>
          <div class="glass-panel p-4">
            <h3 class="form-label" style="margin-bottom:8px;">Puerto</h3>
            <div class="flex items-center gap-2">
              <span id="url-port" class="badge"></span>
              <button class="btn btn-sm btn-outline" onclick="urlCopyPart('port')">Copiar</button>
            </div>
          </div>
          <div class="glass-panel p-4">
            <h3 class="form-label" style="margin-bottom:8px;">Ruta (Pathname)</h3>
            <div class="flex items-center gap-2">
              <span id="url-path" class="badge" style="font-size:14px;word-break:break-all;"></span>
              <button class="btn btn-sm btn-outline" onclick="urlCopyPart('path')">Copiar</button>
            </div>
          </div>
          <div class="glass-panel p-4">
            <h3 class="form-label" style="margin-bottom:8px;">Hash (Fragmento)</h3>
            <div class="flex items-center gap-2">
              <span id="url-hash" class="badge"></span>
              <button class="btn btn-sm btn-outline" onclick="urlCopyPart('hash')">Copiar</button>
            </div>
          </div>
          <div class="glass-panel p-4">
            <h3 class="form-label" style="margin-bottom:8px;">Usuario</h3>
            <div class="flex items-center gap-2">
              <span id="url-user" class="badge"></span>
              <button class="btn btn-sm btn-outline" onclick="urlCopyPart('user')">Copiar</button>
            </div>
          </div>
        </div>
        <div class="glass-panel p-4 mb-4">
          <h3 class="form-label" style="margin-bottom:8px;">URL Completa</h3>
          <div class="flex items-center gap-2">
            <code id="url-full" style="word-break:break-all;flex:1;font-size:13px;"></code>
            <button class="btn btn-sm btn-secondary" onclick="urlCopyPart('full')">Copiar URL</button>
          </div>
        </div>
        <div class="glass-panel p-4">
          <div class="flex justify-between items-center mb-2">
            <h3 class="form-label mb-0">Parámetros de Consulta</h3>
            <span id="url-params-count" class="badge"></span>
          </div>
          <div id="url-params-container"></div>
        </div>
      </div>
    </div>`;

  let currentParts = {};
  let currentURL = '';
  let currentParams = [];

  function parse() {
    const raw = document.getElementById('url-parser-input').value.trim();
    const errorEl = document.getElementById('url-parser-error');
    const resultEl = document.getElementById('url-parser-result');
    if (!raw) { resultEl.classList.add('hidden'); errorEl.style.display = 'none'; return; }

    try {
      const url = new URL(raw);
      errorEl.style.display = 'none';
      resultEl.classList.remove('hidden');
      currentURL = url.href;

      currentParts = {
        proto: url.protocol,
        hostname: url.hostname,
        port: url.port || '(por defecto)',
        path: url.pathname,
        hash: url.hash || '(ninguno)',
        user: url.username || '(ninguno)',
        full: url.href
      };

      document.getElementById('url-proto').textContent = currentParts.proto;
      document.getElementById('url-hostname').textContent = currentParts.hostname;
      document.getElementById('url-port').textContent = currentParts.port;
      document.getElementById('url-path').textContent = currentParts.path;
      document.getElementById('url-hash').textContent = currentParts.hash;
      document.getElementById('url-user').textContent = currentParts.user;
      document.getElementById('url-full').textContent = currentParts.full;

      currentParams = [...url.searchParams.entries()];
      const paramsCount = document.getElementById('url-params-count');
      paramsCount.textContent = `${currentParams.length} parámetro(s)`;
      const container = document.getElementById('url-params-container');

      if (currentParams.length === 0) {
        container.innerHTML = '<p class="text-sm" style="color:var(--color-text-muted);">Sin parámetros de consulta.</p>';
      } else {
        let html = '<table style="width:100%;border-collapse:collapse;font-size:13px;">';
        html += '<thead><tr style="border-bottom:1px solid rgba(255,255,255,0.1);"><th style="text-align:left;padding:8px;color:var(--color-text-muted);">Clave</th><th style="text-align:left;padding:8px;color:var(--color-text-muted);">Valor</th><th style="text-align:right;padding:8px;color:var(--color-text-muted);">Acción</th></tr></thead><tbody>';
        currentParams.forEach(([k, v]) => {
          html += `<tr style="border-bottom:1px solid rgba(255,255,255,0.05);"><td style="padding:8px;font-family:var(--font-family-mono);">${esc(k)}</td><td style="padding:8px;font-family:var(--font-family-mono);">${esc(v)}</td><td style="text-align:right;padding:8px;"><button class="btn btn-sm btn-outline" onclick="navigator.clipboard.writeText('${esc(k)}=${esc(v)}')">Copiar</button></td></tr>`;
        });
        html += '</tbody></table>';
        container.innerHTML = html;
      }
    } catch (e) {
      errorEl.textContent = `URL inválida: ${e.message}`;
      errorEl.style.display = 'block';
      resultEl.classList.add('hidden');
    }
  }

  function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/'/g,"\\'"); }

  window.urlCopyPart = (part) => {
    if (part === 'full') { navigator.clipboard.writeText(currentURL); return; }
    if (currentParts[part]) navigator.clipboard.writeText(currentParts[part]);
  };

  document.getElementById('url-parser-parse').addEventListener('click', parse);
  document.getElementById('url-parser-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') parse(); });
  document.getElementById('url-parser-clear').addEventListener('click', () => {
    document.getElementById('url-parser-input').value = '';
    document.getElementById('url-parser-result').classList.add('hidden');
    document.getElementById('url-parser-error').style.display = 'none';
  });

  console.log('URL Parser initialized');
}
