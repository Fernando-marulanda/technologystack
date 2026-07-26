/**
 * text-shadow-generator.js
 * Genera sombras de texto CSS con vista previa en vivo.
 */

export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Text Shadow Generator</h1>
      <p>Genera sombras de texto CSS con vista previa en vivo.</p>
    </header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">Texto de vista previa</label>
        <input type="text" id="ts-text" class="form-control" value="Hola Mundo" placeholder="Escribe un texto...">
      </div>
      <div class="form-group mb-4">
        <label class="form-label">Sombras</label>
        <div id="ts-shadows"></div>
        <button class="btn btn-sm btn-outline mt-2" id="ts-add">+ Añadir sombra</button>
      </div>
      <div id="ts-preview" style="padding:32px;border-radius:12px;background:#1a1a2e;text-align:center;margin-bottom:16px;">
        <span id="ts-preview-text" style="font-size:2.5rem;font-weight:700;color:#fff;">Hola Mundo</span>
      </div>
      <div class="code-block-wrapper">
        <div class="code-block-header"><span class="code-block-desc">CSS</span><button class="code-block-btn-copy" id="ts-copy">Copiar</button></div>
        <pre class="code-block-pre"><code id="ts-code" class="code-block-code"></code></pre>
      </div>
    </div>`;

  let shadows = [
    { x: 2, y: 2, blur: 4, color: '#000000' },
    { x: -1, y: -1, blur: 2, color: '#3B82F6' }
  ];

  const textInput = document.getElementById('ts-text');
  const previewText = document.getElementById('ts-preview-text');
  const shadowsContainer = document.getElementById('ts-shadows');
  const codeEl = document.getElementById('ts-code');
  const addBtn = document.getElementById('ts-add');
  const copyBtn = document.getElementById('ts-copy');

  if (!previewText) return;

  function renderShadows() {
    if (!shadowsContainer) return;
    shadowsContainer.innerHTML = '';
    shadows.forEach((s, i) => {
      const card = document.createElement('div');
      card.className = 'glass-panel p-4 mb-3';
      card.innerHTML = `
        <div class="flex justify-between items-center mb-2">
          <span class="badge">Sombra ${i + 1}</span>
          <button class="btn btn-sm btn-outline ts-shadow-remove" data-i="${i}" ${shadows.length <= 1 ? 'disabled style="opacity:0.4;"' : ''}>✕</button>
        </div>
        <div class="grid gap-3 sm:grid-cols-4">
          <div class="form-group"><label class="form-label">X Offset</label>
            <input type="number" class="form-control ts-shadow-x" data-i="${i}" value="${s.x}" step="1"></div>
          <div class="form-group"><label class="form-label">Y Offset</label>
            <input type="number" class="form-control ts-shadow-y" data-i="${i}" value="${s.y}" step="1"></div>
          <div class="form-group"><label class="form-label">Blur</label>
            <input type="number" class="form-control ts-shadow-blur" data-i="${i}" value="${s.blur}" min="0" step="1"></div>
          <div class="form-group"><label class="form-label">Color</label>
            <input type="color" class="ts-shadow-color" data-i="${i}" value="${s.color}" style="width:100%;height:38px;border:none;border-radius:6px;cursor:pointer;"></div>
        </div>`;
      shadowsContainer.appendChild(card);
    });

    shadowsContainer.querySelectorAll('.ts-shadow-remove').forEach(el => {
      el.addEventListener('click', (e) => {
        const idx = parseInt(e.target.dataset.i);
        if (shadows.length > 1) {
          shadows.splice(idx, 1);
          renderShadows();
          update();
        }
      });
    });
    shadowsContainer.querySelectorAll('.ts-shadow-x').forEach(el => {
      el.addEventListener('input', (e) => {
        shadows[parseInt(e.target.dataset.i)].x = parseInt(e.target.value) || 0;
        update();
      });
    });
    shadowsContainer.querySelectorAll('.ts-shadow-y').forEach(el => {
      el.addEventListener('input', (e) => {
        shadows[parseInt(e.target.dataset.i)].y = parseInt(e.target.value) || 0;
        update();
      });
    });
    shadowsContainer.querySelectorAll('.ts-shadow-blur').forEach(el => {
      el.addEventListener('input', (e) => {
        shadows[parseInt(e.target.dataset.i)].blur = Math.max(0, parseInt(e.target.value) || 0);
        update();
      });
    });
    shadowsContainer.querySelectorAll('.ts-shadow-color').forEach(el => {
      el.addEventListener('input', (e) => {
        shadows[parseInt(e.target.dataset.i)].color = e.target.value;
        update();
      });
    });
  }

  function update() {
    if (textInput && previewText) {
      previewText.textContent = textInput.value || 'Hola Mundo';
    }

    const shadowStrs = shadows.map(s => `${s.x}px ${s.y}px ${s.blur}px ${s.color}`);
    const css = `text-shadow: ${shadowStrs.join(', ')};`;

    if (previewText) previewText.style.textShadow = shadowStrs.join(', ');
    if (codeEl) codeEl.textContent = css;
  }

  if (textInput) textInput.addEventListener('input', update);
  if (addBtn) addBtn.addEventListener('click', () => {
    shadows.push({ x: 1, y: 1, blur: 2, color: '#000000' });
    renderShadows();
    update();
  });
  if (copyBtn) copyBtn.addEventListener('click', () => {
    if (codeEl) navigator.clipboard.writeText(codeEl.textContent);
    copyBtn.textContent = '¡Copiado!';
    setTimeout(() => copyBtn.textContent = 'Copiar', 2000);
  });

  renderShadows();
  update();
  console.log('Text Shadow Generator initialized');
}
