/**
 * css-tools.js
 * Generadores CSS interactivos: Box Shadow, Border Radius, Gradients, Flexbox, Grid, Transform, Animations, Clip Path.
 */

export function render(pg, container) {
  const tools = [
    { id: 'shadow', label: 'Box Shadow', active: true },
    { id: 'radius', label: 'Border Radius' },
    { id: 'gradient', label: 'Gradients' },
    { id: 'flexbox', label: 'Flexbox' },
    { id: 'grid', label: 'Grid' },
    { id: 'transform', label: 'Transform' },
    { id: 'animation', label: 'Animations' },
    { id: 'clippath', label: 'Clip Path' }
  ];

  container.innerHTML = `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category || 'Web'}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="pg-css-tools">
      <div class="pg-css-tabs">
        ${tools.map(t => `<button class="pg-css-tab ${t.active ? 'active' : ''}" data-tool="${t.id}">${t.label}</button>`).join('')}
      </div>
      <div class="pg-css-workspace">
        <div class="pg-css-controls" id="pg-css-controls"></div>
        <div class="pg-css-preview-area">
          <div class="pg-css-preview-box" id="pg-css-preview"></div>
          <div class="pg-css-output">
            <div class="playground-pane-header">
              <span>CSS Output</span>
              <button class="btn btn-outline btn-sm" id="pg-css-copy">Copiar</button>
            </div>
            <pre class="playground-code-block" id="pg-css-code"></pre>
          </div>
        </div>
      </div>
    </div>
  `;

  let currentTool = 'shadow';
  const controls = document.getElementById('pg-css-controls');
  const preview = document.getElementById('pg-css-preview');
  const codeOut = document.getElementById('pg-css-code');

  const renderers = {
    shadow: () => {
      controls.innerHTML = `
        <label>Horizontal <input type="range" id="cs-h" min="-50" max="50" value="4" class="pg-range"></label>
        <label>Vertical <input type="range" id="cs-v" min="-50" max="50" value="4" class="pg-range"></label>
        <label>Blur <input type="range" id="cs-b" min="0" max="100" value="8" class="pg-range"></label>
        <label>Spread <input type="range" id="cs-s" min="-50" max="50" value="0" class="pg-range"></label>
        <label>Color <input type="color" id="cs-c" value="#000000" class="pg-color-input"></label>
        <label>Opacity <input type="range" id="cs-o" min="0" max="100" value="50" class="pg-range"></label>
        <label><input type="checkbox" id="cs-inset"> Inset</label>
      `;
      const update = () => {
        const h = document.getElementById('cs-h').value;
        const v = document.getElementById('cs-v').value;
        const b = document.getElementById('cs-b').value;
        const s = document.getElementById('cs-s').value;
        const c = document.getElementById('cs-c').value;
        const o = (document.getElementById('cs-o').value / 100).toFixed(2);
        const inset = document.getElementById('cs-inset').checked ? 'inset ' : '';
        const r = parseInt(c.slice(1,3),16), g = parseInt(c.slice(3,5),16), bl = parseInt(c.slice(5,7),16);
        const css = `box-shadow: ${inset}${h}px ${v}px ${b}px ${s}px rgba(${r},${g},${bl},${o});`;
        preview.style.boxShadow = `${inset}${h}px ${v}px ${b}px ${s}px rgba(${r},${g},${bl},${o})`;
        codeOut.textContent = css;
      };
      controls.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    },
    radius: () => {
      controls.innerHTML = `
        <label>Top-Left <input type="range" id="cr-tl" min="0" max="50" value="12" class="pg-range"></label>
        <label>Top-Right <input type="range" id="cr-tr" min="0" max="50" value="12" class="pg-range"></label>
        <label>Bottom-Right <input type="range" id="cr-br" min="0" max="50" value="12" class="pg-range"></label>
        <label>Bottom-Left <input type="range" id="cr-bl" min="0" max="50" value="12" class="pg-range"></label>
      `;
      const update = () => {
        const tl = document.getElementById('cr-tl').value;
        const tr = document.getElementById('cr-tr').value;
        const br = document.getElementById('cr-br').value;
        const bl = document.getElementById('cr-bl').value;
        const css = `border-radius: ${tl}px ${tr}px ${br}px ${bl}px;`;
        preview.style.borderRadius = `${tl}px ${tr}px ${br}px ${bl}px`;
        codeOut.textContent = css;
      };
      controls.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    },
    gradient: () => {
      controls.innerHTML = `
        <label>Tipo
          <select id="cg-type" class="pg-select">
            <option value="linear">Linear</option>
            <option value="radial">Radial</option>
            <option value="conic">Conic</option>
          </select>
        </label>
        <label>Direccion <input type="range" id="cg-dir" min="0" max="360" value="90" class="pg-range"></label>
        <label>Color 1 <input type="color" id="cg-c1" value="#3B82F6" class="pg-color-input"></label>
        <label>Color 2 <input type="color" id="cg-c2" value="#8B5CF6" class="pg-color-input"></label>
        <label>Color 3 (opt) <input type="color" id="cg-c3" value="#EC4899" class="pg-color-input"></label>
        <label><input type="checkbox" id="cg-c3on"> Usar 3er color</label>
      `;
      const update = () => {
        const type = document.getElementById('cg-type').value;
        const dir = document.getElementById('cg-dir').value;
        const c1 = document.getElementById('cg-c1').value;
        const c2 = document.getElementById('cg-c2').value;
        const c3 = document.getElementById('cg-c3').value;
        const use3 = document.getElementById('cg-c3on').checked;
        const colors = use3 ? `${c1}, ${c2}, ${c3}` : `${c1}, ${c2}`;
        let css;
        if (type === 'linear') css = `background: ${type}-gradient(${dir}deg, ${colors});`;
        else if (type === 'radial') css = `background: ${type}-gradient(circle, ${colors});`;
        else css = `background: ${type}-gradient(${dir}deg, ${colors});`;
        preview.style.background = css.replace('background: ', '').replace(';', '');
        codeOut.textContent = css;
      };
      controls.querySelectorAll('input, select').forEach(i => i.addEventListener('input', update));
      update();
    },
    flexbox: () => {
      controls.innerHTML = `
        <label>Justify <select id="cf-jc" class="pg-select"><option>flex-start</option><option selected>center</option><option>flex-end</option><option>space-between</option><option>space-around</option><option>space-evenly</option></select></label>
        <label>Align <select id="cf-ai" class="pg-select"><option>flex-start</option><option selected>center</option><option>flex-end</option><option>stretch</option><option>baseline</option></select></label>
        <label>Direction <select id="cf-dir" class="pg-select"><option selected>row</option><option>row-reverse</option><option>column</option><option>column-reverse</option></select></label>
        <label>Wrap <select id="cf-wrap" class="pg-select"><option selected>nowrap</option><option>wrap</option><option>wrap-reverse</option></select></label>
        <label>Gap <input type="range" id="cf-gap" min="0" max="40" value="8" class="pg-range"></label>
      `;
      preview.style.cssText = '';
      preview.innerHTML = '<div class="pg-flex-item">1</div><div class="pg-flex-item">2</div><div class="pg-flex-item">3</div>';
      const update = () => {
        const jc = document.getElementById('cf-jc').value;
        const ai = document.getElementById('cf-ai').value;
        const dir = document.getElementById('cf-dir').value;
        const wrap = document.getElementById('cf-wrap').value;
        const gap = document.getElementById('cf-gap').value;
        preview.style.display = 'flex';
        preview.style.justifyContent = jc;
        preview.style.alignItems = ai;
        preview.style.flexDirection = dir;
        preview.style.flexWrap = wrap;
        preview.style.gap = gap + 'px';
        preview.style.minHeight = '150px';
        preview.style.padding = '8px';
        preview.style.background = 'rgba(255,255,255,0.05)';
        codeOut.textContent = `display: flex;\njustify-content: ${jc};\nalign-items: ${ai};\nflex-direction: ${dir};\nflex-wrap: ${wrap};\ngap: ${gap}px;`;
      };
      controls.querySelectorAll('select, input').forEach(i => i.addEventListener('input', update));
      update();
    },
    grid: () => {
      controls.innerHTML = `
        <label>Columnas <input type="range" id="cg-cols" min="1" max="6" value="3" class="pg-range"></label>
        <label>Filas <input type="range" id="cg-rows" min="1" max="6" value="2" class="pg-range"></label>
        <label>Gap <input type="range" id="cg-gap" min="0" max="40" value="8" class="pg-range"></label>
        <label>Col Size <select id="cg-colsize" class="pg-select"><option selected>1fr</option><option>auto</option><option>200px</option><option>minmax(150px, 1fr)</option></select></label>
      `;
      preview.style.cssText = '';
      preview.innerHTML = Array.from({ length: 12 }, (_, i) => `<div class="pg-grid-item">${i + 1}</div>`).join('');
      const update = () => {
        const cols = document.getElementById('cg-cols').value;
        const rows = document.getElementById('cg-rows').value;
        const gap = document.getElementById('cg-gap').value;
        const colSize = document.getElementById('cg-colsize').value;
        preview.style.display = 'grid';
        preview.style.gridTemplateColumns = `repeat(${cols}, ${colSize})`;
        preview.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
        preview.style.gap = gap + 'px';
        preview.style.minHeight = '150px';
        preview.style.padding = '8px';
        preview.style.background = 'rgba(255,255,255,0.05)';
        codeOut.textContent = `display: grid;\ngrid-template-columns: repeat(${cols}, ${colSize});\ngrid-template-rows: repeat(${rows}, 1fr);\ngap: ${gap}px;`;
      };
      controls.querySelectorAll('input, select').forEach(i => i.addEventListener('input', update));
      update();
    },
    transform: () => {
      controls.innerHTML = `
        <label>Rotate <input type="range" id="ct-rot" min="0" max="360" value="0" class="pg-range"> <span id="ct-rot-v">0deg</span></label>
        <label>Scale <input type="range" id="ct-scl" min="0" max="300" value="100" class="pg-range"> <span id="ct-scl-v">1</span></label>
        <label>Skew X <input type="range" id="ct-skx" min="-45" max="45" value="0" class="pg-range"> <span id="ct-skx-v">0deg</span></label>
        <label>Skew Y <input type="range" id="ct-sky" min="-45" max="45" value="0" class="pg-range"> <span id="ct-sky-v">0deg</span></label>
        <label>TranslateX <input type="range" id="ct-tx" min="-50" max="50" value="0" class="pg-range"> <span id="ct-tx-v">0px</span></label>
        <label>TranslateY <input type="range" id="ct-ty" min="-50" max="50" value="0" class="pg-range"> <span id="ct-ty-v">0px</span></label>
      `;
      preview.style.width = '80px';
      preview.style.height = '80px';
      preview.style.background = 'var(--color-primary)';
      preview.style.borderRadius = '8px';
      preview.style.transition = 'transform 0.3s';
      preview.style.margin = '40px auto';
      const update = () => {
        const rot = document.getElementById('ct-rot').value;
        const scl = (document.getElementById('ct-scl').value / 100).toFixed(2);
        const skx = document.getElementById('ct-skx').value;
        const sky = document.getElementById('ct-sky').value;
        const tx = document.getElementById('ct-tx').value;
        const ty = document.getElementById('ct-ty').value;
        document.getElementById('ct-rot-v').textContent = rot + 'deg';
        document.getElementById('ct-scl-v').textContent = scl;
        document.getElementById('ct-skx-v').textContent = skx + 'deg';
        document.getElementById('ct-sky-v').textContent = sky + 'deg';
        document.getElementById('ct-tx-v').textContent = tx + 'px';
        document.getElementById('ct-ty-v').textContent = ty + 'px';
        const t = `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${scl}) skew(${skx}deg, ${sky}deg)`;
        preview.style.transform = t;
        codeOut.textContent = `transform: ${t};`;
      };
      controls.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    },
    animation: () => {
      controls.innerHTML = `
        <label>Nombre <select id="ca-name" class="pg-select"><option>pulse</option><option>bounce</option><option>spin</option><option>shake</option><option>fadeIn</option></select></label>
        <label>Duracion <input type="range" id="ca-dur" min="100" max="5000" value="2000" step="100" class="pg-range"> <span id="ca-dur-v">2s</span></label>
        <label>Timing <select id="ca-timing" class="pg-select"><option>ease</option><option selected>ease-in-out</option><option>linear</option><option>ease-in</option><option>ease-out</option></select></label>
        <label>Iteracion <select id="ca-iter" class="pg-select"><option selected>infinite</option><option>1</option><option>2</option><option>3</option><option>5</option></select></label>
        <label>Direccion <select id="ca-dir" class="pg-select"><option selected>normal</option><option>alternate</option><option>reverse</option><option>alternate-reverse</option></select></label>
      `;
      preview.style.width = '80px';
      preview.style.height = '80px';
      preview.style.background = 'var(--color-primary)';
      preview.style.borderRadius = '8px';
      preview.style.margin = '40px auto';
      const anims = {
        pulse: '@keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }',
        bounce: '@keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }',
        spin: '@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }',
        shake: '@keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-10px); } 75% { transform: translateX(10px); } }',
        fadeIn: '@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }'
      };
      const update = () => {
        const name = document.getElementById('ca-name').value;
        const dur = document.getElementById('ca-dur').value;
        const timing = document.getElementById('ca-timing').value;
        const iter = document.getElementById('ca-iter').value;
        const dir = document.getElementById('ca-dir').value;
        document.getElementById('ca-dur-v').textContent = (dur / 1000).toFixed(1) + 's';
        preview.style.animation = `${name} ${(dur / 1000).toFixed(1)}s ${timing} ${iter} ${dir}`;
        const css = `${anims[name]}\n\n.element {\n  animation: ${name} ${(dur / 1000).toFixed(1)}s ${timing} ${iter} ${dir};\n}`;
        codeOut.textContent = css;
      };
      controls.querySelectorAll('input, select').forEach(i => i.addEventListener('input', update));
      update();
    },
    clippath: () => {
      controls.innerHTML = `
        <label>Forma <select id="cc-shape" class="pg-select">
          <option value="circle(50%)">Circle</option>
          <option value="ellipse(50% 40%)">Ellipse</option>
          <option value="polygon(50% 0%, 100% 100%, 0% 100%)">Triangle</option>
          <option value="polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)">Pentagon</option>
          <option value="polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)">Star</option>
          <option value="inset(10% 20% 30% 40% round 10px)">Inset</option>
          <option value="polygon(0 0, 100% 0, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0 75%)">Chat Bubble</option>
        </select></label>
      `;
      preview.style.width = '150px';
      preview.style.height = '150px';
      preview.style.background = 'linear-gradient(135deg, #3B82F6, #8B5CF6)';
      preview.style.margin = '20px auto';
      preview.style.transition = 'clip-path 0.3s';
      const update = () => {
        const shape = document.getElementById('cc-shape').value;
        preview.style.clipPath = shape;
        preview.style.webkitClipPath = shape;
        codeOut.textContent = `clip-path: ${shape};`;
      };
      controls.querySelectorAll('select').forEach(i => i.addEventListener('input', update));
      update();
    }
  };

  function loadTool(toolId) {
    currentTool = toolId;
    preview.style.cssText = '';
    preview.innerHTML = '';
    if (toolId === 'flexbox') preview.innerHTML = '<div class="pg-flex-item">1</div><div class="pg-flex-item">2</div><div class="pg-flex-item">3</div>';
    else if (toolId === 'grid') preview.innerHTML = Array.from({ length: 12 }, (_, i) => `<div class="pg-grid-item">${i + 1}</div>`).join('');
    document.querySelectorAll('.pg-css-tab').forEach(t => t.classList.toggle('active', t.dataset.tool === toolId));
    if (renderers[toolId]) renderers[toolId]();
  }

  document.querySelectorAll('.pg-css-tab').forEach(t => {
    t.addEventListener('click', () => loadTool(t.dataset.tool));
  });

  document.getElementById('pg-css-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(codeOut.textContent); if (window.showToast) window.showToast('CSS copiado', 'success'); } catch {}
  });

  loadTool('shadow');
}
