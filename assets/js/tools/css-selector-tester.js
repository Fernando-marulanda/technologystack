/**
 * css-selector-tester.js
 * Prueba selectores CSS con vista previa en vivo.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">CSS Selector Tester</h1><p>Prueba selectores CSS con vista previa en vivo.</p></header>
    <div class="glass-panel p-6">
      <div class="form-group mb-4">
        <label class="form-label">Selector CSS</label>
        <div class="flex gap-2">
          <input id="cst-selector" class="form-control form-control-sans" placeholder=".clase, #id, div > p, [atributo], etc." style="flex:1;font-family:var(--font-family-mono);">
          <span id="cst-count" class="badge badge-primary" style="min-width:60px;text-align:center;">0</span>
        </div>
      </div>
      <div class="grid gap-4 lg:grid-cols-2">
        <div>
          <label class="form-label">Contenido HTML de prueba</label>
          <div id="cst-sample" class="glass-panel p-4" style="min-height:300px;font-size:13px;">
            <div id="contenedor" class="contenedor-principal">
              <h1 id="titulo" class="titulo-grande">Título Principal</h1>
              <p class="parrafo intro">Este es un párrafo de introducción con <a href="#" class="enlace-interno">un enlace interno</a> y <strong>texto en negrita</strong>.</p>
              <div class="seccion" data-seccion="1">
                <h2 class="subtitulo">Sección Uno</h2>
                <p class="parrafo">Contenido de la sección uno con <em>énfasis</em> y una <a href="https://ejemplo.com" class="enlace-externo" target="_blank">lista de ejemplo</a>.</p>
                <ul class="lista-datos">
                  <li class="item-dato">Elemento A <span class="etiqueta">nuevo</span></li>
                  <li class="item-dato">Elemento B <span class="etiqueta destacado">popular</span></li>
                  <li class="item-dato">Elemento C</li>
                </ul>
              </div>
              <div class="seccion" data-seccion="2">
                <h2 class="subtitulo">Sección Dos</h2>
                <div class="tarjeta" data-tipo="-info">
                  <h3 class="tarjeta-titulo">Tarjeta de Información</h3>
                  <p class="parrafo tarjeta-texto">Contenido de la tarjeta con información relevante.</p>
                  <button class="boton boton-primario" data-accion="abrir">Abrir</button>
                  <button class="boton boton-secundario" data-accion="cerrar">Cerrar</button>
                </div>
                <div class="tarjeta" data-tipo="aviso">
                  <h3 class="tarjeta-titulo">Aviso Importante</h3>
                  <p class="parrafo tarjeta-texto">Este es un aviso que debe ser leído.</p>
                  <span class="badge-aviso">Urgente</span>
                </div>
              </div>
              <footer id="pie" class="pie-pagina">
                <p class="parrafo copyright">&copy; 2026 <a href="#" class="enlace-interno">Technology Stack</a>. Todos los derechos reservados.</p>
              </footer>
            </div>
          </div>
        </div>
        <div>
          <label class="form-label">Elementos coincidentes</label>
          <div id="cst-matches" class="glass-panel p-4" style="min-height:300px;max-height:400px;overflow:auto;font-size:13px;">
            <p style="color:var(--color-text-muted);">Escribe un selector para ver las coincidencias.</p>
          </div>
          <div class="glass-panel p-4 mt-4">
            <label class="form-label" style="margin-bottom:8px;">Referencia de selectores comunes</label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:12px;font-family:var(--font-family-mono);">
              <code style="color:#4ade80;">.clase</code><span style="color:var(--color-text-muted);">Por clase</span>
              <code style="color:#60a5fa;">#id</code><span style="color:var(--color-text-muted);">Por ID</span>
              <code style="color:#c084fc;">elemento</code><span style="color:var(--color-text-muted);">Por tag</span>
              <code style="color:#fb923c;">a, b</code><span style="color:var(--color-text-muted);">Grupo</span>
              <code style="color:#4ade80;">.a .b</code><span style="color:var(--color-text-muted);">Descendiente</span>
              <code style="color:#4ade80;">.a > .b</code><span style="color:var(--color-text-muted);">Hijo directo</span>
              <code style="color:#4ade80;">.a + .b</code><span style="color:var(--color-text-muted);">Hermano adyacente</span>
              <code style="color:#4ade80;">.a ~ .b</code><span style="color:var(--color-text-muted);">Hermano general</span>
              <code style="color:#f87171;">[attr]</code><span style="color:var(--color-text-muted);">Con atributo</span>
              <code style="color:#f87171;">[attr="val"]</code><span style="color:var(--color-text-muted);">Atributo igual</span>
              <code style="color:#facc15;">:first-child</code><span style="color:var(--color-text-muted);">Primer hijo</span>
              <code style="color:#facc15;">:nth-child(n)</code><span style="color:var(--color-text-muted);">N-ésimo hijo</span>
              <code style="color:#facc15;">:hover</code><span style="color:var(--color-text-muted);">Al pasar mouse</span>
              <code style="color:#facc15;">:not(.x)</code><span style="color:var(--color-text-muted);">Excluir</span>
              <code style="color:#60a5fa;">divp</code><span style="color:var(--color-text-muted);">Contains (pseudo)</span>
              <code style="color:#c084fc;">:empty</code><span style="color:var(--color-text-muted);">Vacío</span>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  const sample = document.getElementById('cst-sample');
  const selectorInput = document.getElementById('cst-selector');
  const countBadge = document.getElementById('cst-count');
  const matchesDiv = document.getElementById('cst-matches');

  let prevHighlights = [];

  function clearHighlights() {
    prevHighlights.forEach(el => {
      el.style.outline = '';
      el.style.outlineOffset = '';
      el.style.boxShadow = '';
    });
    prevHighlights = [];
  }

  function testSelector() {
    const sel = selectorInput.value.trim();
    clearHighlights();
    if (!sel) {
      countBadge.textContent = '0';
      matchesDiv.innerHTML = '<p style="color:var(--color-text-muted);">Escribe un selector para ver las coincidencias.</p>';
      return;
    }
    try {
      const matches = sample.querySelectorAll(sel);
      countBadge.textContent = matches.length;
      const colors = ['#60a5fa', '#4ade80', '#c084fc', '#fb923c', '#facc15', '#f87171'];
      let html = '';
      matches.forEach((el, i) => {
        const color = colors[i % colors.length];
        el.style.outline = `2px solid ${color}`;
        el.style.outlineOffset = '2px';
        el.style.boxShadow = `0 0 8px ${color}40`;
        prevHighlights.push(el);
        const tag = el.tagName.toLowerCase();
        const idAttr = el.id ? `#${el.id}` : '';
        const classAttr = el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : '';
        const preview = el.textContent.trim().slice(0, 50);
        html += `<div style="padding:6px 8px;margin-bottom:4px;border-left:3px solid ${color};background:rgba(255,255,255,0.03);border-radius:4px;">
          <code style="font-size:12px;">&lt;${tag}${idAttr}${classAttr}&gt;</code>
          <div style="font-size:11px;color:var(--color-text-muted);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${preview}${el.textContent.trim().length > 50 ? '...' : ''}</div>
        </div>`;
      });
      matchesDiv.innerHTML = html || '<p style="color:var(--color-text-muted);">Sin coincidencias.</p>';
    } catch (e) {
      countBadge.textContent = '!';
      matchesDiv.innerHTML = `<p style="color:var(--color-error);">Selector inválido: ${e.message}</p>`;
    }
  }

  selectorInput.addEventListener('input', testSelector);

  console.log('CSS Selector Tester initialized');
}
