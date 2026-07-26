/**
 * html-css-js-editor.js
 * Editor en vivo de HTML, CSS y JavaScript con resultado en tiempo real.
 */
export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">HTML/CSS/JS Editor</h1>
      <p>Editor en vivo de HTML, CSS y JavaScript con resultado en tiempo real.</p>
    </header>
    <div style="display:flex;flex-direction:column;height:calc(100vh - 180px);min-height:500px;">
      <div style="display:flex;gap:0;margin-bottom:0;">
        <button class="btn btn-sm editor-tab active" data-tab="html" style="border-radius:8px 0 0 0;">HTML</button>
        <button class="btn btn-sm btn-outline editor-tab" data-tab="css" style="border-radius:0;">CSS</button>
        <button class="btn btn-sm btn-outline editor-tab" data-tab="js" style="border-radius:0 0 0 0;">JavaScript</button>
        <div style="flex:1;"></div>
        <button class="btn btn-sm btn-secondary" id="editor-reset">Reiniciar</button>
        <button class="btn btn-sm btn-primary" id="editor-run">Ejecutar</button>
      </div>
      <div style="display:flex;flex:1;gap:0;overflow:hidden;border-radius:0 8px 8px 8px;">
        <div id="editor-panels" style="flex:1;display:flex;flex-direction:column;min-width:0;">
          <textarea id="editor-html" class="form-control" style="flex:1;border-radius:0;font-family:var(--font-family-mono);font-size:13px;resize:none;display:block;" spellcheck="false"><div class="container">
  <h1>¡Hola Mundo!</h1>
  <p>Empieza a editar HTML, CSS y JavaScript.</p>
  <button id="mi-boton">Haz clic aquí</button>
</div></textarea>
          <textarea id="editor-css" class="form-control" style="flex:1;border-radius:0;font-family:var(--font-family-mono);font-size:13px;resize:none;display:none;" spellcheck="false">body {
  font-family: Arial, sans-serif;
  background: #1a1a2e;
  color: #eee;
  margin: 0;
  padding: 20px;
}

.container {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

h1 {
  color: #3B82F6;
  margin-bottom: 16px;
}

button {
  padding: 10px 24px;
  background: #3B82F6;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.2s;
}

button:hover {
  background: #2563EB;
}</textarea>
          <textarea id="editor-js" class="form-control" style="flex:1;border-radius:0;font-family:var(--font-family-mono);font-size:13px;resize:none;display:none;" spellcheck="false">const boton = document.getElementById('mi-boton');
if (boton) {
  boton.addEventListener('click', () => {
    boton.textContent = '¡Clickeado!';
    boton.style.background = '#10B981';
    console.log('Botón presionado');
  });
}</textarea>
        </div>
        <div style="flex:1;border-left:2px solid rgba(255,255,255,0.1);display:flex;flex-direction:column;min-width:0;">
          <div style="padding:6px 12px;background:rgba(0,0,0,0.2);font-size:12px;color:var(--color-text-muted);font-weight:600;">VISTA PREVIA</div>
          <iframe id="editor-preview" sandbox="allow-scripts" style="flex:1;border:none;background:#fff;width:100%;"></iframe>
        </div>
      </div>
    </div>`;

  const htmlArea = document.getElementById('editor-html');
  const cssArea = document.getElementById('editor-css');
  const jsArea = document.getElementById('editor-js');
  const preview = document.getElementById('editor-preview');
  const resetBtn = document.getElementById('editor-reset');
  const runBtn = document.getElementById('editor-run');
  const tabs = document.querySelectorAll('.editor-tab');

  if (!htmlArea || !preview) return;

  let debounceTimer = null;

  const defaultHTML = htmlArea.value;
  const defaultCSS = cssArea.value;
  const defaultJS = jsArea.value;

  function updatePreview() {
    const html = htmlArea.value;
    const css = cssArea.value;
    const js = jsArea.value;
    const doc = `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><style>${css}</style></head>
<body>${html}<script>${js}<\/script></body></html>`;
    preview.srcdoc = doc;
  }

  function scheduleUpdate() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(updatePreview, 400);
  }

  function switchTab(name) {
    tabs.forEach(t => {
      t.classList.remove('active');
      t.classList.add('btn-outline');
      if (t.dataset.tab === name) {
        t.classList.add('active');
        t.classList.remove('btn-outline');
      }
    });
    htmlArea.style.display = name === 'html' ? 'block' : 'none';
    cssArea.style.display = name === 'css' ? 'block' : 'none';
    jsArea.style.display = name === 'js' ? 'block' : 'none';
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  htmlArea.addEventListener('input', scheduleUpdate);
  cssArea.addEventListener('input', scheduleUpdate);
  jsArea.addEventListener('input', scheduleUpdate);

  if (runBtn) runBtn.addEventListener('click', updatePreview);

  if (resetBtn) resetBtn.addEventListener('click', () => {
    htmlArea.value = defaultHTML;
    cssArea.value = defaultCSS;
    jsArea.value = defaultJS;
    updatePreview();
  });

  updatePreview();
  console.log('HTML/CSS/JS Editor initialized');
}
