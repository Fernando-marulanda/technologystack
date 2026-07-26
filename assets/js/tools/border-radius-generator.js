/**
 * border-radius-generator.js
 * Genera border-radius personalizados con vista previa visual.
 */

export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Border Radius Generator</h1>
      <p>Genera border-radius personalizados con vista previa visual.</p>
    </header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="grid gap-6 lg:grid-cols-2">
        <div>
          <div class="form-group mb-4">
            <label class="form-label">Superior Izquierdo</label>
            <div class="flex gap-2">
              <input type="number" id="br-tl" class="form-control" value="12" min="0" max="500">
              <select id="br-tl-unit" class="form-control" style="width:80px;"><option value="px">px</option><option value="%">%</option></select>
            </div>
          </div>
          <div class="form-group mb-4">
            <label class="form-label">Superior Derecho</label>
            <div class="flex gap-2">
              <input type="number" id="br-tr" class="form-control" value="12" min="0" max="500">
              <select id="br-tr-unit" class="form-control" style="width:80px;"><option value="px">px</option><option value="%">%</option></select>
            </div>
          </div>
          <div class="form-group mb-4">
            <label class="form-label">Inferior Derecho</label>
            <div class="flex gap-2">
              <input type="number" id="br-br" class="form-control" value="12" min="0" max="500">
              <select id="br-br-unit" class="form-control" style="width:80px;"><option value="px">px</option><option value="%">%</option></select>
            </div>
          </div>
          <div class="form-group mb-4">
            <label class="form-label">Inferior Izquierdo</label>
            <div class="flex gap-2">
              <input type="number" id="br-bl" class="form-control" value="12" min="0" max="500">
              <select id="br-bl-unit" class="form-control" style="width:80px;"><option value="px">px</option><option value="%">%</option></select>
            </div>
          </div>
          <div class="form-group mb-4">
            <label class="form-label flex items-center gap-2">
              <input type="checkbox" id="br-uniform"> Uniforme (4 valores iguales)
            </label>
          </div>
          <div class="form-group mb-4" id="br-uniform-group" style="display:none;">
            <label class="form-label">Radio uniforme</label>
            <div class="flex gap-2">
              <input type="number" id="br-uniform-val" class="form-control" value="12" min="0" max="500">
              <select id="br-uniform-unit" class="form-control" style="width:80px;"><option value="px">px</option><option value="%">%</option></select>
            </div>
          </div>
        </div>
        <div>
          <div id="br-preview" style="width:220px;height:220px;background:linear-gradient(135deg,#3B82F6,#8B5CF6);margin:0 auto 16px;transition:border-radius 0.2s;"></div>
          <div class="code-block-wrapper">
            <div class="code-block-header">
              <span class="code-block-desc">CSS</span>
              <button class="code-block-btn-copy" id="br-copy">Copiar</button>
            </div>
            <pre class="code-block-pre"><code id="br-code" class="code-block-code"></code></pre>
          </div>
        </div>
      </div>
    </div>`;

  const corners = ['tl', 'tr', 'br', 'bl'];
  const inputs = {};
  const units = {};

  corners.forEach(c => {
    inputs[c] = document.getElementById('br-' + c);
    units[c] = document.getElementById('br-' + c + '-unit');
  });

  const uniformCheck = document.getElementById('br-uniform');
  const uniformGroup = document.getElementById('br-uniform-group');
  const uniformVal = document.getElementById('br-uniform-val');
  const uniformUnit = document.getElementById('br-uniform-unit');
  const preview = document.getElementById('br-preview');
  const codeEl = document.getElementById('br-code');
  const copyBtn = document.getElementById('br-copy');

  if (!preview) return;

  function update() {
    const isUniform = uniformCheck && uniformCheck.checked;
    if (uniformGroup) uniformGroup.style.display = isUniform ? '' : 'none';

    let radii;
    if (isUniform) {
      const v = (uniformVal ? uniformVal.value : 12);
      const u = (uniformUnit ? uniformUnit.value : 'px');
      const val = v + u;
      radii = [val, val, val, val];
    } else {
      radii = corners.map(c => (inputs[c] ? inputs[c].value : 0) + (units[c] ? units[c].value : 'px'));
    }

    const css = `border-radius: ${radii.join(' ')};`;
    if (preview) preview.style.borderRadius = radii.join(' ');
    if (codeEl) codeEl.textContent = css;
  }

  corners.forEach(c => {
    if (inputs[c]) inputs[c].addEventListener('input', update);
    if (units[c]) units[c].addEventListener('change', update);
  });

  if (uniformCheck) uniformCheck.addEventListener('change', update);
  if (uniformVal) uniformVal.addEventListener('input', update);
  if (uniformUnit) uniformUnit.addEventListener('change', update);
  if (copyBtn) copyBtn.addEventListener('click', () => {
    if (codeEl) navigator.clipboard.writeText(codeEl.textContent);
    copyBtn.textContent = '¡Copiado!';
    setTimeout(() => copyBtn.textContent = 'Copiar', 2000);
  });

  update();
  console.log('Border Radius Generator initialized');
}
