/**
 * git-commit-message.js
 * Genera mensajes de commit convencionales para Git.
 */
export function init() {
  const types = [
    { value: 'feat', label: 'feat', desc: 'Nueva funcionalidad' },
    { value: 'fix', label: 'fix', desc: 'Corrección de bug' },
    { value: 'docs', label: 'docs', desc: 'Documentación' },
    { value: 'style', label: 'style', desc: 'Estilo (formato, puntos y coma, etc.)' },
    { value: 'refactor', label: 'refactor', desc: 'Refactorización de código' },
    { value: 'test', label: 'test', desc: 'Tests' },
    { value: 'chore', label: 'chore', desc: 'Tareas de mantenimiento' },
    { value: 'perf', label: 'perf', desc: 'Mejora de rendimiento' },
    { value: 'ci', label: 'ci', desc: 'Integración continua' },
    { value: 'build', label: 'build', desc: 'Sistema de build' }
  ];

  let breaking = false;

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Git Commit Message</h1><p>Genera mensajes de commit convencionales para Git.</p></header>
    <div class="grid gap-6 lg:grid-cols-2">
      <div class="glass-panel p-6">
        <h2 class="form-label mb-4">Configuración del Commit</h2>
        <div class="form-group mb-4">
          <label class="form-label">Tipo</label>
          <div class="flex flex-wrap gap-2" id="gcm-types">
            ${types.map(t => `<button class="btn btn-sm btn-outline" data-type="${t.value}" title="${t.desc}" onclick="gcmSetType('${t.value}')">${t.label}</button>`).join('')}
          </div>
        </div>
        <div class="form-group mb-4">
          <label class="form-label">Alcance (scope) <small style="color:var(--color-text-muted);">opcional</small></label>
          <input id="gcm-scope" class="form-control" placeholder="Ej: api, auth, ui" oninput="gcmUpdate()">
        </div>
        <div class="form-group mb-4">
          <label class="form-label">Descripción corta</label>
          <input id="gcm-desc" class="form-control" placeholder="Descripción breve del cambio" oninput="gcmUpdate()">
        </div>
        <div class="form-group mb-4">
          <label class="form-label">Cuerpo (body) <small style="color:var(--color-text-muted);">opcional</small></label>
          <textarea id="gcm-body" class="form-control" rows="4" placeholder="Detalles adicionales del commit..." style="font-family:var(--font-family-mono);font-size:13px;resize:vertical;" oninput="gcmUpdate()"></textarea>
        </div>
        <div class="form-group mb-6">
          <label class="form-label flex items-center gap-2">
            <input type="checkbox" id="gcm-breaking" onchange="gcmToggleBreaking()"> Cambio destructivo (BREAKING CHANGE)
          </label>
        </div>
        <div class="flex gap-3">
          <button class="btn btn-primary" onclick="gcmUpdate()">Generar</button>
          <button class="btn btn-secondary" onclick="gcmCopy()">Copiar</button>
          <button class="btn btn-outline" onclick="gcmClear()">Limpiar</button>
        </div>
      </div>
      <div class="glass-panel p-6">
        <h2 class="form-label mb-4">Vista Previa</h2>
        <div class="code-block-wrapper">
          <div class="code-block-header">
            <span class="code-block-desc">Mensaje de Commit</span>
            <button class="code-block-btn-copy" onclick="gcmCopy()">Copiar</button>
          </div>
          <pre class="code-block-pre"><code id="gcm-output" class="code-block-code" style="font-size:15px;white-space:pre-wrap;"></code></pre>
        </div>
        <div class="mt-4">
          <h3 class="form-label mb-2">Referencia Rápida</h3>
          <div style="font-size:13px;color:var(--color-text-muted);line-height:1.8;">
            <div><span class="badge">feat</span> Nueva funcionalidad</div>
            <div><span class="badge">fix</span> Corrección de bug</div>
            <div><span class="badge">docs</span> Documentación</div>
            <div><span class="badge">style</span> Formato sin cambio de lógica</div>
            <div><span class="badge">refactor</span> Reestructurar código</div>
            <div><span class="badge">test</span> Agregar/modificar tests</div>
            <div><span class="badge">chore</span> Tareas de mantenimiento</div>
            <div><span class="badge">perf</span> Mejora de rendimiento</div>
            <div><span class="badge">ci</span> Configuración de CI/CD</div>
            <div><span class="badge">build</span> Sistema de build/dependencias</div>
          </div>
        </div>
      </div>
    </div>`;

  let selectedType = 'feat';
  let activeTypeBtn = null;

  console.log('Git Commit Message initialized');

  window.gcmSetType = function(type) {
    selectedType = type;
    document.querySelectorAll('#gcm-types .btn').forEach(btn => {
      btn.className = btn.dataset.type === type ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-outline';
    });
    gcmUpdate();
  };

  window.gcmToggleBreaking = function() {
    breaking = document.getElementById('gcm-breaking').checked;
    gcmUpdate();
  };

  window.gcmUpdate = function() {
    const scope = document.getElementById('gcm-scope').value.trim();
    const desc = document.getElementById('gcm-desc').value.trim();
    const body = document.getElementById('gcm-body').value.trim();

    let header = selectedType;
    if (scope) header += `(${scope})`;
    if (breaking) header += '!';
    header += ': ' + (desc || '...');

    let msg = header;
    if (body) msg += '\n\n' + body;
    if (breaking) msg += '\n\nBREAKING CHANGE: ' + (desc || 'Cambio destructivo');

    document.getElementById('gcm-output').textContent = msg;
  };

  window.gcmCopy = async function() {
    const text = document.getElementById('gcm-output').textContent;
    if (text) await navigator.clipboard.writeText(text);
  };

  window.gcmClear = function() {
    document.getElementById('gcm-scope').value = '';
    document.getElementById('gcm-desc').value = '';
    document.getElementById('gcm-body').value = '';
    document.getElementById('gcm-breaking').checked = false;
    breaking = false;
    gcmSetType('feat');
  };

  gcmSetType('feat');
  gcmUpdate();
}