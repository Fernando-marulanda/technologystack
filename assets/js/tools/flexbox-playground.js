/**
 * flexbox-playground.js
 * Experimenta con Flexbox y ve los resultados en tiempo real.
 */

export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Flexbox Playground</h1>
      <p>Experimenta con Flexbox y ve los resultados en tiempo real.</p>
    </header>
    <div class="glass-panel p-6 mb-6">
      <h2 style="font-size:1.1rem;font-weight:600;margin-bottom:16px;">Contenedor Flex</h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div class="form-group">
          <label class="form-label">flex-direction</label>
          <select id="fp-dir" class="form-control">
            <option value="row">row</option><option value="row-reverse">row-reverse</option>
            <option value="column">column</option><option value="column-reverse">column-reverse</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">justify-content</label>
          <select id="fp-justify" class="form-control">
            <option value="flex-start">flex-start</option><option value="flex-end">flex-end</option>
            <option value="center">center</option><option value="space-between">space-between</option>
            <option value="space-around">space-around</option><option value="space-evenly">space-evenly</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">align-items</label>
          <select id="fp-align" class="form-control">
            <option value="stretch">stretch</option><option value="flex-start">flex-start</option>
            <option value="flex-end">flex-end</option><option value="center">center</option>
            <option value="baseline">baseline</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">flex-wrap</label>
          <select id="fp-wrap" class="form-control">
            <option value="nowrap">nowrap</option><option value="wrap">wrap</option>
            <option value="wrap-reverse">wrap-reverse</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Gap (px)</label>
          <input type="number" id="fp-gap" class="form-control" value="8" min="0" max="64">
        </div>
        <div class="form-group">
          <label class="form-label">align-content</label>
          <select id="fp-align-content" class="form-control">
            <option value="stretch">stretch</option><option value="flex-start">flex-start</option>
            <option value="flex-end">flex-end</option><option value="center">center</option>
            <option value="space-between">space-between</option><option value="space-around">space-around</option>
          </select>
        </div>
      </div>
    </div>
    <div class="glass-panel p-6 mb-6">
      <div class="flex justify-between items-center mb-4">
        <h2 style="font-size:1.1rem;font-weight:600;">Elementos hijos</h2>
        <div class="flex gap-2">
          <button class="btn btn-sm btn-primary" id="fp-add">+ Añadir</button>
          <button class="btn btn-sm btn-outline" id="fp-remove">− Quitar</button>
        </div>
      </div>
      <div id="fp-items-config"></div>
    </div>
    <div class="glass-panel p-6 mb-6">
      <h2 style="font-size:1.1rem;font-weight:600;margin-bottom:16px;">Vista previa</h2>
      <div id="fp-container" style="min-height:200px;padding:16px;border:2px dashed rgba(255,255,255,0.2);border-radius:12px;display:flex;gap:8px;"></div>
    </div>
    <div class="glass-panel p-6">
      <div class="code-block-wrapper">
        <div class="code-block-header"><span class="code-block-desc">CSS</span><button class="code-block-btn-copy" id="fp-copy">Copiar</button></div>
        <pre class="code-block-pre"><code id="fp-code" class="code-block-code"></code></pre>
      </div>
    </div>`;

  let items = [
    { grow: 0, shrink: 1, basis: 'auto', alignSelf: 'auto', label: '1' },
    { grow: 0, shrink: 1, basis: 'auto', alignSelf: 'auto', label: '2' },
    { grow: 0, shrink: 1, basis: 'auto', alignSelf: 'auto', label: '3' }
  ];

  const container = document.getElementById('fp-container');
  const configEl = document.getElementById('fp-items-config');
  const codeEl = document.getElementById('fp-code');
  const addBtn = document.getElementById('fp-add');
  const removeBtn = document.getElementById('fp-remove');
  const copyBtn = document.getElementById('fp-copy');

  if (!container) return;

  const ctrls = {
    dir: document.getElementById('fp-dir'),
    justify: document.getElementById('fp-justify'),
    align: document.getElementById('fp-align'),
    wrap: document.getElementById('fp-wrap'),
    gap: document.getElementById('fp-gap'),
    alignContent: document.getElementById('fp-align-content')
  };

  function renderItems() {
    if (!configEl) return;
    configEl.innerHTML = '';
    items.forEach((item, i) => {
      const card = document.createElement('div');
      card.className = 'glass-panel p-4 mb-3';
      card.innerHTML = `
        <div class="flex justify-between items-center mb-2">
          <span class="badge">Item ${item.label}</span>
          <button class="btn btn-sm btn-outline fp-item-remove" data-i="${i}">✕</button>
        </div>
        <div class="grid gap-3 sm:grid-cols-4">
          <div class="form-group"><label class="form-label">flex-grow</label>
            <input type="number" class="form-control fp-item-grow" data-i="${i}" value="${item.grow}" min="0" max="10"></div>
          <div class="form-group"><label class="form-label">flex-shrink</label>
            <input type="number" class="form-control fp-item-shrink" data-i="${i}" value="${item.shrink}" min="0" max="10"></div>
          <div class="form-group"><label class="form-label">flex-basis</label>
            <input type="text" class="form-control fp-item-basis" data-i="${i}" value="${item.basis}"></div>
          <div class="form-group"><label class="form-label">align-self</label>
            <select class="form-control fp-item-self" data-i="${i}">
              <option ${item.alignSelf === 'auto' ? 'selected' : ''}>auto</option>
              <option ${item.alignSelf === 'flex-start' ? 'selected' : ''}>flex-start</option>
              <option ${item.alignSelf === 'flex-end' ? 'selected' : ''}>flex-end</option>
              <option ${item.alignSelf === 'center' ? 'selected' : ''}>center</option>
              <option ${item.alignSelf === 'stretch' ? 'selected' : ''}>stretch</option>
            </select>
          </div>
        </div>`;
      configEl.appendChild(card);
    });

    configEl.querySelectorAll('.fp-item-remove').forEach(el => {
      el.addEventListener('click', (e) => {
        const idx = parseInt(e.target.dataset.i);
        if (items.length > 1) {
          items.splice(idx, 1);
          renderItems();
          update();
        }
      });
    });
    configEl.querySelectorAll('.fp-item-grow').forEach(el => {
      el.addEventListener('input', (e) => {
        items[parseInt(e.target.dataset.i)].grow = parseInt(e.target.value) || 0;
        update();
      });
    });
    configEl.querySelectorAll('.fp-item-shrink').forEach(el => {
      el.addEventListener('input', (e) => {
        items[parseInt(e.target.dataset.i)].shrink = parseInt(e.target.value) || 0;
        update();
      });
    });
    configEl.querySelectorAll('.fp-item-basis').forEach(el => {
      el.addEventListener('input', (e) => {
        items[parseInt(e.target.dataset.i)].basis = e.target.value || 'auto';
        update();
      });
    });
    configEl.querySelectorAll('.fp-item-self').forEach(el => {
      el.addEventListener('change', (e) => {
        items[parseInt(e.target.dataset.i)].alignSelf = e.target.value;
        update();
      });
    });
  }

  function update() {
    const dir = ctrls.dir ? ctrls.dir.value : 'row';
    const justify = ctrls.justify ? ctrls.justify.value : 'flex-start';
    const align = ctrls.align ? ctrls.align.value : 'stretch';
    const wrap = ctrls.wrap ? ctrls.wrap.value : 'nowrap';
    const gap = ctrls.gap ? ctrls.gap.value : '8';
    const alignContent = ctrls.alignContent ? ctrls.alignContent.value : 'stretch';

    container.style.display = 'flex';
    container.style.flexDirection = dir;
    container.style.justifyContent = justify;
    container.style.alignItems = align;
    container.style.flexWrap = wrap;
    container.style.gap = gap + 'px';
    container.style.alignContent = alignContent;

    container.innerHTML = '';
    items.forEach((item, i) => {
      const div = document.createElement('div');
      div.style.cssText = `background:linear-gradient(135deg,rgba(59,130,246,0.8),rgba(139,92,246,0.8));padding:16px 20px;border-radius:8px;color:#fff;font-weight:600;text-align:center;min-width:60px;min-height:40px;display:flex;align-items:center;justify-content:center;`;
      div.style.flexGrow = item.grow;
      div.style.flexShrink = item.shrink;
      div.style.flexBasis = item.basis;
      div.style.alignSelf = item.alignSelf;
      div.textContent = item.label;
      container.appendChild(div);
    });

    const cssLines = [
      `display: flex;`,
      `flex-direction: ${dir};`,
      `justify-content: ${justify};`,
      `align-items: ${align};`,
      `flex-wrap: ${wrap};`,
      `gap: ${gap}px;`,
      `align-content: ${alignContent};`
    ];
    if (codeEl) codeEl.textContent = cssLines.join('\n');
  }

  Object.values(ctrls).forEach(el => {
    if (el) el.addEventListener('input', update);
    if (el) el.addEventListener('change', update);
  });

  if (addBtn) addBtn.addEventListener('click', () => {
    const num = items.length + 1;
    items.push({ grow: 0, shrink: 1, basis: 'auto', alignSelf: 'auto', label: String(num) });
    renderItems();
    update();
  });
  if (removeBtn) removeBtn.addEventListener('click', () => {
    if (items.length > 1) {
      items.pop();
      renderItems();
      update();
    }
  });
  if (copyBtn) copyBtn.addEventListener('click', () => {
    if (codeEl) navigator.clipboard.writeText(codeEl.textContent);
    copyBtn.textContent = '¡Copiado!';
    setTimeout(() => copyBtn.textContent = 'Copiar', 2000);
  });

  renderItems();
  update();
  console.log('Flexbox Playground initialized');
}
