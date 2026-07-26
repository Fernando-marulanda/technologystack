/**
 * css-unit-converter.js
 * Convierte entre px, rem, em y porcentajes al instante.
 */

export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">CSS Unit Converter</h1>
      <p>Convierte entre px, rem, em y porcentajes al instante.</p>
    </header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">Tamaño de fuente base (px)</label>
        <input type="number" id="cuc-base" class="form-control" value="16" min="1" max="200">
      </div>
      <div class="grid gap-4 sm:grid-cols-2 mb-4">
        <div class="form-group">
          <label class="form-label">Valor de entrada</label>
          <input type="number" id="cuc-input" class="form-control" value="16" step="any">
        </div>
        <div class="form-group">
          <label class="form-label">Unidad de origen</label>
          <select id="cuc-unit" class="form-control">
            <option value="px">px</option>
            <option value="rem">rem</option>
            <option value="em">em</option>
            <option value="percent">%</option>
          </select>
        </div>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 mb-6" id="cuc-results">
        <div class="form-group">
          <label class="form-label">Pixels (px)</label>
          <div class="flex"><input type="text" id="cuc-out-px" class="form-control form-control-sans" readonly><button class="btn btn-sm btn-outline" onclick="cucCopy('cuc-out-px')">Copiar</button></div>
        </div>
        <div class="form-group">
          <label class="form-label">Rem</label>
          <div class="flex"><input type="text" id="cuc-out-rem" class="form-control form-control-sans" readonly><button class="btn btn-sm btn-outline" onclick="cucCopy('cuc-out-rem')">Copiar</button></div>
        </div>
        <div class="form-group">
          <label class="form-label">Em</label>
          <div class="flex"><input type="text" id="cuc-out-em" class="form-control form-control-sans" readonly><button class="btn btn-sm btn-outline" onclick="cucCopy('cuc-out-em')">Copiar</button></div>
        </div>
        <div class="form-group">
          <label class="form-label">Porcentaje (%)</label>
          <div class="flex"><input type="text" id="cuc-out-percent" class="form-control form-control-sans" readonly><button class="btn btn-sm btn-outline" onclick="cucCopy('cuc-out-percent')">Copiar</button></div>
        </div>
      </div>
      <div id="cuc-preview" style="height:48px;border-radius:8px;background:var(--color-primary);transition:width 0.3s;margin-bottom:8px;"></div>
      <p class="text-muted" style="font-size:0.85rem;" id="cuc-info"></p>
    </div>`;

  const inputEl = document.getElementById('cuc-input');
  const unitEl = document.getElementById('cuc-unit');
  const baseEl = document.getElementById('cuc-base');
  const infoEl = document.getElementById('cuc-info');
  const previewEl = document.getElementById('cuc-preview');

  if (!inputEl || !unitEl || !baseEl) return;

  window.cucCopy = (id) => {
    const el = document.getElementById(id);
    if (el) navigator.clipboard.writeText(el.value);
  };

  function toPx(val, unit, base) {
    switch (unit) {
      case 'px': return val;
      case 'rem': return val * base;
      case 'em': return val * base;
      case 'percent': return (val / 100) * base;
      default: return val;
    }
  }

  function convert() {
    const val = parseFloat(inputEl.value) || 0;
    const unit = unitEl.value;
    const base = parseFloat(baseEl.value) || 16;
    const px = toPx(val, unit, base);

    document.getElementById('cuc-out-px').value = px.toFixed(2) + 'px';
    document.getElementById('cuc-out-rem').value = (px / base).toFixed(4) + 'rem';
    document.getElementById('cuc-out-em').value = (px / base).toFixed(4) + 'em';
    document.getElementById('cuc-out-percent').value = ((px / base) * 100).toFixed(2) + '%';

    const previewWidth = Math.min(Math.max(px, 0), 600);
    previewEl.style.width = previewWidth + 'px';
    infoEl.textContent = `${val}${unit === 'percent' ? '%' : unit} equivale a ${px.toFixed(2)}px con una fuente base de ${base}px.`;
  }

  inputEl.addEventListener('input', convert);
  unitEl.addEventListener('change', convert);
  baseEl.addEventListener('input', convert);

  convert();
  console.log('CSS Unit Converter initialized');
}
