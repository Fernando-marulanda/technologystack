/**
 * box-shadow-generator.js
 * Genera sombras CSS con vista previa en tiempo real.
 */

export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Box Shadow Generator</h1>
      <p>Genera sombras CSS con vista previa en tiempo real.</p>
    </header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="grid gap-6 lg:grid-cols-2">
        <div>
          <div class="form-group mb-4">
            <label class="form-label">X Offset: <span id="bs-x-val">4</span>px</label>
            <input type="range" id="bs-x" min="-50" max="50" value="4" style="width:100%;accent-color:var(--color-primary);">
          </div>
          <div class="form-group mb-4">
            <label class="form-label">Y Offset: <span id="bs-y-val">4</span>px</label>
            <input type="range" id="bs-y" min="-50" max="50" value="4" style="width:100%;accent-color:var(--color-primary);">
          </div>
          <div class="form-group mb-4">
            <label class="form-label">Blur: <span id="bs-blur-val">8</span>px</label>
            <input type="range" id="bs-blur" min="0" max="100" value="8" style="width:100%;accent-color:var(--color-primary);">
          </div>
          <div class="form-group mb-4">
            <label class="form-label">Spread: <span id="bs-spread-val">0</span>px</label>
            <input type="range" id="bs-spread" min="-50" max="50" value="0" style="width:100%;accent-color:var(--color-primary);">
          </div>
          <div class="form-group mb-4">
            <label class="form-label">Color</label>
            <input type="color" id="bs-color" value="#00000040" style="width:100%;height:42px;border:none;border-radius:8px;cursor:pointer;">
          </div>
          <div class="form-group mb-4">
            <label class="form-label flex items-center gap-2">
              <input type="checkbox" id="bs-inset"> Inset
            </label>
          </div>
        </div>
        <div>
          <div id="bs-preview" style="width:200px;height:200px;background:#fff;border-radius:12px;margin:0 auto 16px;transition:box-shadow 0.15s;"></div>
          <div class="code-block-wrapper">
            <div class="code-block-header">
              <span class="code-block-desc">CSS</span>
              <button class="code-block-btn-copy" id="bs-copy">Copiar</button>
            </div>
            <pre class="code-block-pre"><code id="bs-code" class="code-block-code"></code></pre>
          </div>
        </div>
      </div>
    </div>`;

  const els = {
    x: document.getElementById('bs-x'),
    y: document.getElementById('bs-y'),
    blur: document.getElementById('bs-blur'),
    spread: document.getElementById('bs-spread'),
    color: document.getElementById('bs-color'),
    inset: document.getElementById('bs-inset'),
    preview: document.getElementById('bs-preview'),
    code: document.getElementById('bs-code'),
    copy: document.getElementById('bs-copy')
  };

  if (!els.x || !els.preview) return;

  const valLabels = {
    x: document.getElementById('bs-x-val'),
    y: document.getElementById('bs-y-val'),
    blur: document.getElementById('bs-blur-val'),
    spread: document.getElementById('bs-spread-val')
  };

  function update() {
    const x = els.x.value;
    const y = els.y.value;
    const blur = els.blur.value;
    const spread = els.spread.value;
    const color = els.color.value;
    const inset = els.inset.checked ? 'inset ' : '';

    valLabels.x.textContent = x;
    valLabels.y.textContent = y;
    valLabels.blur.textContent = blur;
    valLabels.spread.textContent = spread;

    const shadow = `${inset}${x}px ${y}px ${blur}px ${spread}px ${color}`;
    const css = `box-shadow: ${shadow};`;

    els.preview.style.boxShadow = shadow;
    els.code.textContent = css;
  }

  ['x', 'y', 'blur', 'spread'].forEach(k => {
    if (els[k]) els[k].addEventListener('input', update);
  });
  if (els.color) els.color.addEventListener('input', update);
  if (els.inset) els.inset.addEventListener('change', update);
  if (els.copy) els.copy.addEventListener('click', () => {
    navigator.clipboard.writeText(els.code.textContent);
    els.copy.textContent = '¡Copiado!';
    setTimeout(() => els.copy.textContent = 'Copiar', 2000);
  });

  update();
  console.log('Box Shadow Generator initialized');
}
