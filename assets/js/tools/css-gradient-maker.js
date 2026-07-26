/**
 * css-gradient-maker.js
 * Crea gradientes lineales y radiales con vista previa en vivo.
 */

export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">CSS Gradient Maker</h1>
      <p>Crea gradientes lineales y radiales con vista previa en vivo.</p>
    </header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">Tipo de gradiente</label>
        <select id="cg-type" class="form-control">
          <option value="linear">Lineal</option>
          <option value="radial">Radial</option>
          <option value="conic">Cónico</option>
        </select>
      </div>
      <div class="form-group mb-4" id="cg-angle-wrap">
        <label class="form-label">Ángulo: <span id="cg-angle-val">135</span>°</label>
        <input type="range" id="cg-angle" min="0" max="360" value="135" style="width:100%;accent-color:var(--color-primary);">
      </div>
      <div class="form-group mb-4">
        <label class="form-label">Paradas de color</label>
        <div id="cg-stops"></div>
        <button class="btn btn-sm btn-outline mt-2" id="cg-add-stop">+ Añadir parada</button>
      </div>
      <div id="cg-preview" style="height:200px;border-radius:12px;margin-bottom:16px;transition:background 0.3s;"></div>
      <div class="code-block-wrapper">
        <div class="code-block-header">
          <span class="code-block-desc">CSS</span>
          <button class="code-block-btn-copy" id="cg-copy">Copiar</button>
        </div>
        <pre class="code-block-pre"><code id="cg-code" class="code-block-code"></code></pre>
      </div>
    </div>`;

  let stops = [
    { color: '#3B82F6', position: 0 },
    { color: '#8B5CF6', position: 50 },
    { color: '#EC4899', position: 100 }
  ];

  const typeEl = document.getElementById('cg-type');
  const angleEl = document.getElementById('cg-angle');
  const angleValEl = document.getElementById('cg-angle-val');
  const angleWrap = document.getElementById('cg-angle-wrap');
  const stopsContainer = document.getElementById('cg-stops');
  const previewEl = document.getElementById('cg-preview');
  const codeEl = document.getElementById('cg-code');
  const copyBtn = document.getElementById('cg-copy');
  const addBtn = document.getElementById('cg-add-stop');

  if (!previewEl) return;

  function renderStops() {
    if (!stopsContainer) return;
    stopsContainer.innerHTML = '';
    stops.forEach((stop, i) => {
      const row = document.createElement('div');
      row.className = 'flex gap-2 mb-2 items-center';
      row.innerHTML = `
        <input type="color" class="cg-stop-color" data-i="${i}" value="${stop.color}" style="width:48px;height:36px;border:none;border-radius:6px;cursor:pointer;">
        <input type="range" class="cg-stop-pos" data-i="${i}" min="0" max="100" value="${stop.position}" style="flex:1;accent-color:var(--color-primary);">
        <span class="cg-stop-label" style="min-width:40px;text-align:right;font-size:0.85rem;">${stop.position}%</span>
        <button class="btn btn-sm btn-outline cg-stop-remove" data-i="${i}" ${stops.length <= 2 ? 'disabled style="opacity:0.4;"' : ''}>✕</button>`;
      stopsContainer.appendChild(row);
    });

    stopsContainer.querySelectorAll('.cg-stop-color').forEach(el => {
      el.addEventListener('input', (e) => {
        stops[parseInt(e.target.dataset.i)].color = e.target.value;
        update();
      });
    });
    stopsContainer.querySelectorAll('.cg-stop-pos').forEach(el => {
      el.addEventListener('input', (e) => {
        const idx = parseInt(e.target.dataset.i);
        stops[idx].position = parseInt(e.target.value);
        e.target.parentElement.querySelector('.cg-stop-label').textContent = e.target.value + '%';
        update();
      });
    });
    stopsContainer.querySelectorAll('.cg-stop-remove').forEach(el => {
      el.addEventListener('click', (e) => {
        const idx = parseInt(e.target.dataset.i);
        if (stops.length > 2) {
          stops.splice(idx, 1);
          renderStops();
          update();
        }
      });
    });
  }

  function update() {
    const type = typeEl ? typeEl.value : 'linear';
    const angle = angleEl ? angleEl.value : 135;

    if (angleWrap) angleWrap.style.display = type === 'radial' ? 'none' : '';
    if (angleValEl) angleValEl.textContent = angle;

    const sorted = [...stops].sort((a, b) => a.position - b.position);
    const stopStr = sorted.map(s => `${s.color} ${s.position}%`).join(', ');

    let css;
    if (type === 'linear') {
      css = `linear-gradient(${angle}deg, ${stopStr})`;
    } else if (type === 'radial') {
      css = `radial-gradient(circle, ${stopStr})`;
    } else {
      css = `conic-gradient(from ${angle}deg, ${stopStr})`;
    }

    if (previewEl) previewEl.style.background = css;
    if (codeEl) codeEl.textContent = `background: ${css};`;
  }

  if (typeEl) typeEl.addEventListener('change', update);
  if (angleEl) angleEl.addEventListener('input', update);
  if (addBtn) addBtn.addEventListener('click', () => {
    stops.push({ color: '#000000', position: 100 });
    renderStops();
    update();
  });
  if (copyBtn) copyBtn.addEventListener('click', () => {
    if (codeEl) navigator.clipboard.writeText(codeEl.textContent);
    copyBtn.textContent = '¡Copiado!';
    setTimeout(() => copyBtn.textContent = 'Copiar', 2000);
  });

  renderStops();
  update();
  console.log('CSS Gradient Maker initialized');
}
