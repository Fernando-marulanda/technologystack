/**
 * css-grid-playground.js
 * Experimenta con CSS Grid y diseña layouts visualmente.
 */

export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">CSS Grid Playground</h1>
      <p>Experimenta con CSS Grid y diseña layouts visualmente.</p>
    </header>
    <div class="glass-panel p-6 mb-6">
      <h2 style="font-size:1.1rem;font-weight:600;margin-bottom:16px;">Configuración del Grid</h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div class="form-group">
          <label class="form-label">grid-template-columns</label>
          <input type="text" id="gp-cols" class="form-control form-control-sans" value="1fr 1fr 1fr" placeholder="e.g. 1fr 1fr 1fr">
        </div>
        <div class="form-group">
          <label class="form-label">grid-template-rows</label>
          <input type="text" id="gp-rows" class="form-control form-control-sans" value="auto auto" placeholder="e.g. auto auto">
        </div>
        <div class="form-group">
          <label class="form-label">column-gap (px)</label>
          <input type="number" id="gp-col-gap" class="form-control" value="12" min="0" max="64">
        </div>
        <div class="form-group">
          <label class="form-label">row-gap (px)</label>
          <input type="number" id="gp-row-gap" class="form-control" value="12" min="0" max="64">
        </div>
        <div class="form-group">
          <label class="form-label">justify-items</label>
          <select id="gp-justify-items" class="form-control">
            <option value="stretch">stretch</option><option value="start">start</option>
            <option value="end">end</option><option value="center">center</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">align-items</label>
          <select id="gp-align-items" class="form-control">
            <option value="stretch">stretch</option><option value="start">start</option>
            <option value="end">end</option><option value="center">center</option>
          </select>
        </div>
      </div>
    </div>
    <div class="glass-panel p-6 mb-6">
      <div class="flex justify-between items-center mb-4">
        <h2 style="font-size:1.1rem;font-weight:600;">Elementos de la cuadrícula</h2>
        <div class="flex gap-2">
          <button class="btn btn-sm btn-primary" id="gp-add">+ Añadir</button>
          <button class="btn btn-sm btn-outline" id="gp-remove">− Quitar</button>
        </div>
      </div>
      <div id="gp-items-config"></div>
    </div>
    <div class="glass-panel p-6 mb-6">
      <h2 style="font-size:1.1rem;font-weight:600;margin-bottom:16px;">Vista previa</h2>
      <div id="gp-container" style="min-height:250px;padding:12px;border:2px dashed rgba(255,255,255,0.2);border-radius:12px;"></div>
    </div>
    <div class="glass-panel p-6">
      <div class="code-block-wrapper">
        <div class="code-block-header"><span class="code-block-desc">CSS</span><button class="code-block-btn-copy" id="gp-copy">Copiar</button></div>
        <pre class="code-block-pre"><code id="gp-code" class="code-block-code"></code></pre>
      </div>
    </div>`;

  let gridItems = [
    { col: '1 / 4', row: '1 / 2', label: 'Header' },
    { col: '1 / 2', row: '2 / 3', label: 'Sidebar' },
    { col: '2 / 4', row: '2 / 3', label: 'Content' },
    { col: '1 / 4', row: '3 / 4', label: 'Footer' }
  ];

  const container = document.getElementById('gp-container');
  const configEl = document.getElementById('gp-items-config');
  const codeEl = document.getElementById('gp-code');
  const addBtn = document.getElementById('gp-add');
  const removeBtn = document.getElementById('gp-remove');
  const copyBtn = document.getElementById('gp-copy');

  if (!container) return;

  const ctrls = {
    cols: document.getElementById('gp-cols'),
    rows: document.getElementById('gp-rows'),
    colGap: document.getElementById('gp-col-gap'),
    rowGap: document.getElementById('gp-row-gap'),
    justifyItems: document.getElementById('gp-justify-items'),
    alignItems: document.getElementById('gp-align-items')
  };

  function renderConfig() {
    if (!configEl) return;
    configEl.innerHTML = '';
    gridItems.forEach((item, i) => {
      const card = document.createElement('div');
      card.className = 'glass-panel p-4 mb-3';
      card.innerHTML = `
        <div class="flex justify-between items-center mb-2">
          <span class="badge">${item.label}</span>
          <button class="btn btn-sm btn-outline gp-item-remove" data-i="${i}">✕</button>
        </div>
        <div class="grid gap-3 sm:grid-cols-3">
          <div class="form-group"><label class="form-label">grid-column</label>
            <input type="text" class="form-control form-control-sans gp-item-col" data-i="${i}" value="${item.col}"></div>
          <div class="form-group"><label class="form-label">grid-row</label>
            <input type="text" class="form-control form-control-sans gp-item-row" data-i="${i}" value="${item.row}"></div>
          <div class="form-group"><label class="form-label">Etiqueta</label>
            <input type="text" class="form-control gp-item-label" data-i="${i}" value="${item.label}"></div>
        </div>`;
      configEl.appendChild(card);
    });

    configEl.querySelectorAll('.gp-item-remove').forEach(el => {
      el.addEventListener('click', (e) => {
        const idx = parseInt(e.target.dataset.i);
        if (gridItems.length > 1) {
          gridItems.splice(idx, 1);
          renderConfig();
          update();
        }
      });
    });
    configEl.querySelectorAll('.gp-item-col').forEach(el => {
      el.addEventListener('input', (e) => {
        gridItems[parseInt(e.target.dataset.i)].col = e.target.value;
        update();
      });
    });
    configEl.querySelectorAll('.gp-item-row').forEach(el => {
      el.addEventListener('input', (e) => {
        gridItems[parseInt(e.target.dataset.i)].row = e.target.value;
        update();
      });
    });
    configEl.querySelectorAll('.gp-item-label').forEach(el => {
      el.addEventListener('input', (e) => {
        gridItems[parseInt(e.target.dataset.i)].label = e.target.value;
        renderConfig();
        update();
      });
    });
  }

  function update() {
    const cols = ctrls.cols ? ctrls.cols.value : '1fr 1fr 1fr';
    const rows = ctrls.rows ? ctrls.rows.value : 'auto auto';
    const colGap = ctrls.colGap ? ctrls.colGap.value : '12';
    const rowGap = ctrls.rowGap ? ctrls.rowGap.value : '12';
    const justifyItems = ctrls.justifyItems ? ctrls.justifyItems.value : 'stretch';
    const alignItems = ctrls.alignItems ? ctrls.alignItems.value : 'stretch';

    container.style.display = 'grid';
    container.style.gridTemplateColumns = cols;
    container.style.gridTemplateRows = rows;
    container.style.columnGap = colGap + 'px';
    container.style.rowGap = rowGap + 'px';
    container.style.justifyItems = justifyItems;
    container.style.alignItems = alignItems;

    container.innerHTML = '';
    gridItems.forEach(item => {
      const div = document.createElement('div');
      div.style.cssText = `background:linear-gradient(135deg,rgba(59,130,246,0.8),rgba(139,92,246,0.8));padding:16px;border-radius:8px;color:#fff;font-weight:600;text-align:center;display:flex;align-items:center;justify-content:center;min-height:60px;`;
      div.style.gridColumn = item.col;
      div.style.gridRow = item.row;
      div.textContent = item.label;
      container.appendChild(div);
    });

    const cssLines = [
      `display: grid;`,
      `grid-template-columns: ${cols};`,
      `grid-template-rows: ${rows};`,
      `column-gap: ${colGap}px;`,
      `row-gap: ${rowGap}px;`,
      `justify-items: ${justifyItems};`,
      `align-items: ${alignItems};`
    ];
    if (codeEl) codeEl.textContent = cssLines.join('\n');
  }

  Object.values(ctrls).forEach(el => {
    if (el) el.addEventListener('input', update);
    if (el) el.addEventListener('change', update);
  });

  if (addBtn) addBtn.addEventListener('click', () => {
    const num = gridItems.length + 1;
    gridItems.push({ col: 'auto', row: 'auto', label: 'Item ' + num });
    renderConfig();
    update();
  });
  if (removeBtn) removeBtn.addEventListener('click', () => {
    if (gridItems.length > 1) {
      gridItems.pop();
      renderConfig();
      update();
    }
  });
  if (copyBtn) copyBtn.addEventListener('click', () => {
    if (codeEl) navigator.clipboard.writeText(codeEl.textContent);
    copyBtn.textContent = '¡Copiado!';
    setTimeout(() => copyBtn.textContent = 'Copiar', 2000);
  });

  renderConfig();
  update();
  console.log('CSS Grid Playground initialized');
}
