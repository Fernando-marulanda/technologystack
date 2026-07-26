/** http-request-builder.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">HTTP Request Builder</h1>
      <p>Construye y prueba peticiones HTTP con facilidad.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="grid gap-4 mb-4" style="grid-template-columns:140px 1fr;">
        <div class="form-group mb-0">
          <label class="form-label">Método</label>
          <select id="http-method" class="form-control" onchange="toggleBody()">
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="PATCH">PATCH</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">URL</label>
          <input id="http-url" class="form-control" placeholder="https://api.ejemplo.com/endpoint" style="font-family:var(--font-family-mono);font-size:13px;">
        </div>
      </div>
      <div class="form-group mb-4">
        <label class="form-label">Headers</label>
        <div id="http-headers">
          <div class="flex gap-2 mb-2 items-center">
            <input class="form-control http-header-key" placeholder="Content-Type" style="flex:1;font-size:13px;">
            <input class="form-control http-header-val" placeholder="application/json" style="flex:2;font-size:13px;">
            <button class="btn btn-sm btn-outline" onclick="removeHeader(this)" title="Eliminar">✕</button>
          </div>
        </div>
        <button class="btn btn-sm btn-outline mt-2" onclick="addHeader()">+ Agregar Header</button>
      </div>
      <div class="form-group mb-4" id="http-body-group" style="display:none;">
        <label class="form-label">Cuerpo (Body)</label>
        <textarea id="http-body" class="form-control" rows="6" placeholder='{"key": "value"}' style="font-family:var(--font-family-mono);font-size:13px;"></textarea>
      </div>
      <button class="btn btn-primary w-full mb-6" onclick="sendRequest()">Enviar Petición</button>
      <div id="http-loading" style="display:none;text-align:center;padding:20px;color:var(--color-text-muted);">
        <span style="display:inline-block;animation:spin 1s linear infinite;font-size:1.5rem;">⟳</span> Enviando...
      </div>
      <div id="http-response" style="display:none;">
        <div class="glass-panel p-4 mb-4">
          <h3 style="font-size:0.9rem;" class="mb-2">ESTADO</h3>
          <div id="http-status" style="font-size:1.2rem;font-weight:600;"></div>
        </div>
        <div class="glass-panel p-4 mb-4">
          <div class="flex justify-between items-center mb-2">
            <h3 style="font-size:0.9rem;">HEADERS DE RESPUESTA</h3>
            <button class="btn btn-sm btn-outline" onclick="copyResponseHeaders()">Copiar</button>
          </div>
          <pre id="http-response-headers" class="code-block-pre" style="font-size:12px;max-height:200px;overflow:auto;"></pre>
        </div>
        <div class="glass-panel p-4">
          <div class="flex justify-between items-center mb-2">
            <h3 style="font-size:0.9rem;">CUERPO DE RESPUESTA</h3>
            <button class="btn btn-sm btn-outline" onclick="copyResponseBody()">Copiar</button>
          </div>
          <pre id="http-response-body" class="code-block-pre" style="font-size:12px;max-height:400px;overflow:auto;"></pre>
        </div>
      </div>
      <div id="http-error" style="display:none;" class="glass-panel p-4" style="border:1px solid rgba(239,68,68,0.3);background:rgba(239,68,68,0.05);color:var(--color-error);"></div>
    </div>
    <style>@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}</style>`;

  window.toggleBody = function () {
    const method = document.getElementById('http-method').value;
    const bodyGroup = document.getElementById('http-body-group');
    bodyGroup.style.display = ['POST', 'PUT', 'PATCH'].includes(method) ? 'block' : 'none';
  };

  window.addHeader = function () {
    const container = document.getElementById('http-headers');
    const row = document.createElement('div');
    row.className = 'flex gap-2 mb-2 items-center';
    row.innerHTML = `
      <input class="form-control http-header-key" placeholder="Header-Name" style="flex:1;font-size:13px;">
      <input class="form-control http-header-val" placeholder="value" style="flex:2;font-size:13px;">
      <button class="btn btn-sm btn-outline" onclick="removeHeader(this)" title="Eliminar">✕</button>`;
    container.appendChild(row);
  };

  window.removeHeader = function (btn) {
    const container = document.getElementById('http-headers');
    if (container.children.length > 1) btn.closest('.flex').remove();
  };

  window.copyResponseHeaders = async function () {
    const el = document.getElementById('http-response-headers');
    if (el) await navigator.clipboard.writeText(el.textContent);
  };

  window.copyResponseBody = async function () {
    const el = document.getElementById('http-response-body');
    if (el) await navigator.clipboard.writeText(el.textContent);
  };

  window.sendRequest = async function () {
    const method = document.getElementById('http-method').value;
    const url = document.getElementById('http-url').value.trim();
    const loadingEl = document.getElementById('http-loading');
    const responseEl = document.getElementById('http-response');
    const errorEl = document.getElementById('http-error');

    responseEl.style.display = 'none';
    errorEl.style.display = 'none';

    if (!url) {
      errorEl.innerHTML = '<strong>Error:</strong> Por favor, ingresa una URL.';
      errorEl.style.display = 'block';
      return;
    }

    try { new URL(url); } catch (e) {
      errorEl.innerHTML = '<strong>Error:</strong> URL inválida. Asegúrate de incluir el protocolo (https://).';
      errorEl.style.display = 'block';
      return;
    }

    const headers = {};
    document.querySelectorAll('#http-headers .flex').forEach(row => {
      const key = row.querySelector('.http-header-key')?.value.trim();
      const val = row.querySelector('.http-header-val')?.value.trim();
      if (key) headers[key] = val || '';
    });

    const fetchOpts = { method, headers };

    if (['POST', 'PUT', 'PATCH'].includes(method)) {
      const body = document.getElementById('http-body').value;
      if (body) fetchOpts.body = body;
    }

    loadingEl.style.display = 'block';

    try {
      const startTime = performance.now();
      const response = await fetch(url, fetchOpts);
      const endTime = performance.now();
      const duration = (endTime - startTime).toFixed(0);

      const responseHeaders = {};
      response.headers.forEach((value, key) => {
        responseHeaders[key] = value;
      });

      let responseBody = await response.text();
      try {
        responseBody = JSON.stringify(JSON.parse(responseBody), null, 2);
      } catch (e) { /* keep as text */ }

      const statusColor = response.ok ? 'var(--color-secondary)' : 'var(--color-error)';
      document.getElementById('http-status').innerHTML = `
        <span style="color:${statusColor};">${response.status}</span>
        <span style="color:var(--color-text-muted);font-size:0.9rem;font-weight:400;margin-left:8px;">${response.statusText || ''}</span>
        <span style="color:var(--color-text-muted);font-size:0.8rem;font-weight:400;margin-left:12px;">${duration}ms</span>`;

      document.getElementById('http-response-headers').textContent = Object.entries(responseHeaders)
        .map(([k, v]) => `${k}: ${v}`).join('\n');
      document.getElementById('http-response-body').textContent = responseBody;

      loadingEl.style.display = 'none';
      responseEl.style.display = 'block';
    } catch (err) {
      loadingEl.style.display = 'none';
      let errorMsg = err.message;
      if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
        errorMsg = 'Error de red o CORS. El navegador bloqueó la petición por política de same-origin. ' +
          'Esto es normal en herramientas del lado del cliente. Intenta con una API que soporte CORS ' +
          'o usa un servidor proxy. Error original: ' + err.message;
      }
      errorEl.innerHTML = `<strong>Error de petición:</strong> ${errorMsg}`;
      errorEl.style.display = 'block';
    }
  };

  console.log('HTTP Request Builder initialized');
}
