/**
 * http-status-codes.js
 * Referencia completa de códigos de estado HTTP.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">HTTP Status Codes</h1><p>Referencia completa de códigos de estado HTTP.</p></header>
    <div class="glass-panel p-6">
      <div class="flex gap-2 mb-4 flex-wrap" id="http-cat-filters">
        <button class="btn btn-sm btn-primary" data-cat="all">Todos</button>
        <button class="btn btn-sm btn-outline" data-cat="1xx">1xx Información</button>
        <button class="btn btn-sm btn-outline" data-cat="2xx">2xx Éxito</button>
        <button class="btn btn-sm btn-outline" data-cat="3xx">3xx Redirección</button>
        <button class="btn btn-sm btn-outline" data-cat="4xx">4xx Cliente</button>
        <button class="btn btn-sm btn-outline" data-cat="5xx">5xx Servidor</button>
      </div>
      <div class="form-group mb-4">
        <input id="http-search" class="form-control form-control-sans" placeholder="Buscar por código o descripción..." style="font-size:14px;">
      </div>
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:13px;" id="http-table">
          <thead>
            <tr style="border-bottom:2px solid rgba(255,255,255,0.1);">
              <th style="text-align:left;padding:10px 12px;color:var(--color-text-muted);width:80px;">Código</th>
              <th style="text-align:left;padding:10px 12px;color:var(--color-text-muted);width:120px;">Categoría</th>
              <th style="text-align:left;padding:10px 12px;color:var(--color-text-muted);width:220px;">Nombre</th>
              <th style="text-align:left;padding:10px 12px;color:var(--color-text-muted);">Descripción</th>
            </tr>
          </thead>
          <tbody id="http-tbody"></tbody>
        </table>
      </div>
      <p id="http-count" class="text-sm mt-4" style="color:var(--color-text-muted);"></p>
    </div>`;

  const codes = [
    { code: 100, cat: '1xx', name: 'Continue', desc: 'El servidor ha recibido los headers de la petición y el cliente debe proceder a enviar el body.', use: 'Peticiones grandes con header Expect: 100-continue' },
    { code: 101, cat: '1xx', name: 'Switching Protocols', desc: 'El servidor está cambiando el protocolo de conexión según el header Upgrade del cliente.', use: 'Upgrade a WebSocket o HTTP/2' },
    { code: 102, cat: '1xx', name: 'Processing', desc: 'El servidor está procesando la petición pero aún no tiene una respuesta disponible.', use: 'WebDAV, peticiones largas' },
    { code: 200, cat: '2xx', name: 'OK', desc: 'La petición ha tenido éxito. La respuesta depende del método HTTP utilizado.', use: 'Respuesta estándar exitosa' },
    { code: 201, cat: '2xx', name: 'Created', desc: 'La petición ha sido exitosa y como resultado se ha creado un nuevo recurso.', use: 'POST que crea un recurso' },
    { code: 202, cat: '2xx', name: 'Accepted', desc: 'La petición ha sido aceptada para procesamiento, pero el procesamiento no ha terminado.', use: 'Procesamiento asíncrono' },
    { code: 203, cat: '2xx', name: 'Non-Authoritative Information', desc: 'La petición fue exitosa, pero el contenido ha sido modificado por un proxy.', use: 'Respuesta modificada por proxy' },
    { code: 204, cat: '2xx', name: 'No Content', desc: 'La petición fue exitosa, pero no hay contenido para enviar en el body de la respuesta.', use: 'DELETE exitoso, actualización sin retorno' },
    { code: 205, cat: '2xx', name: 'Reset Content', desc: 'La petición fue exitosa y el cliente debe restablecer la vista del documento.', use: 'Formularios tras envío' },
    { code: 206, cat: '2xx', name: 'Partial Content', desc: 'El servidor está entregando solo una parte del recurso debido al header Range.', use: 'Descargas parciales, streaming' },
    { code: 300, cat: '3xx', name: 'Multiple Choices', desc: 'Indica múltiples opciones para el recurso, de las cuales el cliente puede elegir.', use: 'Negociación de contenido' },
    { code: 301, cat: '3xx', name: 'Moved Permanently', desc: 'El recurso solicitado ha sido movido permanentemente a una nueva URL.', use: 'Cambio permanente de dominio' },
    { code: 302, cat: '3xx', name: 'Found', desc: 'El recurso solicitado reside temporalmente bajo una URL diferente.', use: 'Redirección temporal, login' },
    { code: 303, cat: '3xx', name: 'See Other', desc: 'El servidor redirige al cliente a otra URL para obtener la respuesta con GET.', use: 'Tras POST exitoso' },
    { code: 304, cat: '3xx', name: 'Not Modified', desc: 'El recurso no ha sido modificado desde la última petición (caché válida).', use: 'Caché del navegador' },
    { code: 307, cat: '3xx', name: 'Temporary Redirect', desc: 'El recurso ha sido movido temporalmente a otra URL manteniendo el método HTTP.', use: 'Redirección temporal sin cambio de método' },
    { code: 308, cat: '3xx', name: 'Permanent Redirect', desc: 'El recurso ha sido movido permanentemente a otra URL manteniendo el método HTTP.', use: 'Redirección permanente sin cambio de método' },
    { code: 400, cat: '4xx', name: 'Bad Request', desc: 'El servidor no puede procesar la petición debido a un error en el cliente.', use: 'JSON malformado, parámetros inválidos' },
    { code: 401, cat: '4xx', name: 'Unauthorized', desc: 'Se requiere autenticación para acceder al recurso solicitado.', use: 'Token ausente o inválido' },
    { code: 403, cat: '4xx', name: 'Forbidden', desc: 'El cliente no tiene permisos para acceder al recurso.', use: 'Acceso denegado por permisos' },
    { code: 404, cat: '4xx', name: 'Not Found', desc: 'El servidor no puede encontrar el recurso solicitado.', use: 'URL inexistente' },
    { code: 405, cat: '4xx', name: 'Method Not Allowed', desc: 'El método HTTP de la petición no está permitido para el recurso.', use: 'POST a un endpoint solo GET' },
    { code: 408, cat: '4xx', name: 'Request Timeout', desc: 'El servidor agotó el tiempo de espera para recibir la petición completa.', use: 'Conexión lenta del cliente' },
    { code: 409, cat: '4xx', name: 'Conflict', desc: 'La petición entró en conflicto con el estado actual del servidor.', use: 'Edición simultánea de recursos' },
    { code: 410, cat: '4xx', name: 'Gone', desc: 'El recurso solicitado ha sido eliminado permanentemente y no estará disponible.', use: 'Recurso eliminado definitivamente' },
    { code: 411, cat: '4xx', name: 'Length Required', desc: 'El servidor requiere que la petición incluya el header Content-Length.', use: 'Body sin content-length' },
    { code: 412, cat: '4xx', name: 'Precondition Failed', desc: 'Una condición del header no se cumple para la petición.', use: 'Etags, condicionales fallidas' },
    { code: 413, cat: '4xx', name: 'Content Too Large', desc: 'El body de la petición es más grande de lo que el servidor está dispuesto a procesar.', use: 'Upload excesivamente grande' },
    { code: 414, cat: '4xx', name: 'URI Too Long', desc: 'La URI de la petición es más larga de lo que el servidor puede manejar.', use: 'Query string demasiado larga' },
    { code: 415, cat: '4xx', name: 'Unsupported Media Type', desc: 'El formato del body de la petición no es soportado por el servidor.', use: 'Content-Type no aceptado' },
    { code: 422, cat: '4xx', name: 'Unprocessable Content', desc: 'La petición está bien formada pero tiene errores semánticos.', use: 'Validación de datos' },
    { code: 429, cat: '4xx', name: 'Too Many Requests', desc: 'El cliente ha enviado demasiadas peticiones en un período de tiempo dado.', use: 'Rate limiting' },
    { code: 500, cat: '5xx', name: 'Internal Server Error', desc: 'El servidor encontró una situación inesperada que le impiso cumplir la petición.', use: 'Error no controlado en el servidor' },
    { code: 501, cat: '5xx', name: 'Not Implemented', desc: 'El servidor no soporta la funcionalidad requerida para procesar la petición.', use: 'Método HTTP no implementado' },
    { code: 502, cat: '5xx', name: 'Bad Gateway', desc: 'El servidor recibió una respuesta inválida de un servidor upstream.', use: 'Proxy o gateway con error' },
    { code: 503, cat: '5xx', name: 'Service Unavailable', desc: 'El servidor no está disponible para procesar la petición (sobrecarga o mantenimiento).', use: 'Mantenimiento o saturación' },
    { code: 504, cat: '5xx', name: 'Gateway Timeout', desc: 'El servidor no recibió una respuesta a tiempo de un servidor upstream.', use: 'Timeout de proxy/gateway' },
    { code: 505, cat: '5xx', name: 'HTTP Version Not Supported', desc: 'El servidor no soporta la versión del protocolo HTTP usada en la petición.', use: 'Versión HTTP obsoleta' },
  ];

  const catColors = {
    '1xx': 'background:rgba(59,130,246,0.15);color:#60a5fa;',
    '2xx': 'background:rgba(34,197,94,0.15);color:#4ade80;',
    '3xx': 'background:rgba(250,204,21,0.15);color:#facc15;',
    '4xx': 'background:rgba(249,115,22,0.15);color:#fb923c;',
    '5xx': 'background:rgba(239,68,68,0.15);color:#f87171;',
  };

  const catNames = { '1xx': 'Información', '2xx': 'Éxito', '3xx': 'Redirección', '4xx': 'Cliente', '5xx': 'Servidor' };
  let activeCat = 'all';

  function render() {
    const search = document.getElementById('http-search').value.toLowerCase();
    const filtered = codes.filter(c => {
      if (activeCat !== 'all' && c.cat !== activeCat) return false;
      if (search && !String(c.code).includes(search) && !c.name.toLowerCase().includes(search) && !c.desc.toLowerCase().includes(search) && !c.use.toLowerCase().includes(search)) return false;
      return true;
    });
    const tbody = document.getElementById('http-tbody');
    tbody.innerHTML = filtered.map(c => `
      <tr style="border-bottom:1px solid rgba(255,255,255,0.05);">
        <td style="padding:8px 12px;font-weight:600;font-family:var(--font-family-mono);"><span class="badge" style="${catColors[c.cat]}">${c.code}</span></td>
        <td style="padding:8px 12px;"><span class="badge" style="${catColors[c.cat]}font-size:11px;">${c.cat} ${catNames[c.cat]}</span></td>
        <td style="padding:8px 12px;font-weight:500;">${c.name}</td>
        <td style="padding:8px 12px;color:var(--color-text-muted);">${c.desc}<br><em style="font-size:11px;">Ej: ${c.use}</em></td>
      </tr>
    `).join('');
    document.getElementById('http-count').textContent = `${filtered.length} de ${codes.length} códigos`;
  }

  document.querySelectorAll('#http-cat-filters button').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      document.querySelectorAll('#http-cat-filters button').forEach(b => {
        b.className = b.dataset.cat === activeCat ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-outline';
      });
      render();
    });
  });

  document.getElementById('http-search').addEventListener('input', render);
  render();
  console.log('HTTP Status Codes initialized');
}
