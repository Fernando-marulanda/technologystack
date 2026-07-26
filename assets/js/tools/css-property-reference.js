/** css-property-reference.js */
export function init() {
  const PROPERTIES = [
    { name: 'align-content', cat: 'Layout', desc: 'Alinea el contenido dentro de un contenedor flex/grid.', vals: 'stretch, center, flex-start, flex-end, space-between, space-around', ex: 'align-content: center;' },
    { name: 'align-items', cat: 'Layout', desc: 'Alinea ítems en el cross axis de un flex/grid.', vals: 'stretch, center, flex-start, flex-end, baseline', ex: 'align-items: center;' },
    { name: 'align-self', cat: 'Layout', desc: 'Alinea un ítem individual en el cross axis.', vals: 'auto, stretch, center, flex-start, flex-end', ex: 'align-self: flex-end;' },
    { name: 'animation', cat: 'Animation', desc: 'Atajo para definir todas las propiedades de animación.', vals: 'nombre duración timing retraso dirección', ex: 'animation: fadeIn 0.5s ease-in;' },
    { name: 'animation-delay', cat: 'Animation', desc: 'Retraso antes de iniciar la animación.', vals: '0s, 1s, 500ms', ex: 'animation-delay: 0.3s;' },
    { name: 'animation-duration', cat: 'Animation', desc: 'Duración de un ciclo de animación.', vals: '0s, 1s, 2s, 500ms', ex: 'animation-duration: 1.5s;' },
    { name: 'animation-fill-mode', cat: 'Animation', desc: 'Estilo aplicado antes/después de la animación.', vals: 'none, forwards, backwards, both', ex: 'animation-fill-mode: forwards;' },
    { name: 'animation-iteration-count', cat: 'Animation', desc: 'Número de veces que se repite la animación.', vals: '1, 2, infinite', ex: 'animation-iteration-count: infinite;' },
    { name: 'animation-name', cat: 'Animation', desc: 'Nombre de la animación keyframes.', vals: 'fadeIn, slideUp, customKeyframe', ex: 'animation-name: fadeIn;' },
    { name: 'animation-timing-function', cat: 'Animation', desc: 'Velocidad de la animación a lo largo del ciclo.', vals: 'ease, linear, ease-in, ease-out, ease-in-out', ex: 'animation-timing-function: ease-in-out;' },
    { name: 'background', cat: 'Background', desc: 'Atajo para todas las propiedades de fondo.', vals: 'color image repeat position', ex: 'background: #fff url("img.png") no-repeat center;' },
    { name: 'background-attachment', cat: 'Background', desc: 'Si el fondo scrollea con el contenido.', vals: 'scroll, fixed, local', ex: 'background-attachment: fixed;' },
    { name: 'background-color', cat: 'Background', desc: 'Color de fondo del elemento.', vals: '#fff, rgb(255,255,255), transparent', ex: 'background-color: #f0f0f0;' },
    { name: 'background-image', cat: 'Background', desc: 'Imagen de fondo del elemento.', vals: 'url(), linear-gradient(), none', ex: 'background-image: url("bg.jpg");' },
    { name: 'background-position', cat: 'Background', desc: 'Posición de la imagen de fondo.', vals: 'center, top left, 50% 50%', ex: 'background-position: center top;' },
    { name: 'background-repeat', cat: 'Background', desc: 'Controla la repetición de la imagen de fondo.', vals: 'repeat, no-repeat, repeat-x, repeat-y', ex: 'background-repeat: no-repeat;' },
    { name: 'background-size', cat: 'Background', desc: 'Tamaño de la imagen de fondo.', vals: 'auto, cover, contain, 100px 200px', ex: 'background-size: cover;' },
    { name: 'border', cat: 'Border', desc: 'Atajo para ancho, estilo y color del borde.', vals: '1px solid #000, 2px dashed red', ex: 'border: 1px solid #ccc;' },
    { name: 'border-collapse', cat: 'Border', desc: 'Colapsa bordes de tablas.', vals: 'separate, collapse', ex: 'border-collapse: collapse;' },
    { name: 'border-color', cat: 'Border', desc: 'Color del borde.', vals: '#000, red, transparent', ex: 'border-color: #333;' },
    { name: 'border-radius', cat: 'Border', desc: 'Redondea las esquinas del elemento.', vals: '0, 5px, 50%, 10px 20px', ex: 'border-radius: 8px;' },
    { name: 'border-style', cat: 'Border', desc: 'Estilo del borde.', vals: 'solid, dashed, dotted, none', ex: 'border-style: solid;' },
    { name: 'border-width', cat: 'Border', desc: 'Ancho del borde.', vals: '0, 1px, 2px, medium', ex: 'border-width: 2px;' },
    { name: 'bottom', cat: 'Positioning', desc: 'Posiciona el borde inferior desde el padre.', vals: 'auto, 0, 10px, 50%', ex: 'bottom: 20px;' },
    { name: 'box-shadow', cat: 'Border', desc: 'Añade sombra al elemento.', vals: 'none, 0 2px 4px rgba(0,0,0,0.3)', ex: 'box-shadow: 0 4px 6px rgba(0,0,0,0.1);' },
    { name: 'box-sizing', cat: 'Layout', desc: 'Define cómo se calcula el ancho/alto total.', vals: 'content-box, border-box', ex: 'box-sizing: border-box;' },
    { name: 'caption-side', cat: 'Table', desc: 'Posición del caption de una tabla.', vals: 'top, bottom', ex: 'caption-side: top;' },
    { name: 'clear', cat: 'Layout', desc: 'Controla el comportamiento de float.', vals: 'none, left, right, both', ex: 'clear: both;' },
    { name: 'clip', cat: 'Visual', desc: 'Recorta un elemento con forma rectangular.', vals: 'auto, rect()', ex: 'clip: rect(0, 50px, 50px, 0);' },
    { name: 'color', cat: 'Typography', desc: 'Color del texto del elemento.', vals: '#000, rgb(0,0,0), currentColor', ex: 'color: #333;' },
    { name: 'column-count', cat: 'Layout', desc: 'Número de columnas para el contenido.', vals: 'auto, 2, 3, 4', ex: 'column-count: 3;' },
    { name: 'column-gap', cat: 'Layout', desc: 'Espacio entre columnas.', vals: 'normal, 10px, 20px', ex: 'column-gap: 20px;' },
    { name: 'content', cat: 'Pseudo-elements', desc: 'Contenido generado para pseudo-elementos.', vals: 'normal, "texto", attr(), counter()', ex: 'content: "● ";' },
    { name: 'counter-increment', cat: 'Pseudo-elements', desc: 'Incrementa un contador CSS.', vals: 'none, section, section 1', ex: 'counter-increment: section;' },
    { name: 'counter-reset', cat: 'Pseudo-elements', desc: 'Resetea un contador CSS.', vals: 'none, section, section 0', ex: 'counter-reset: section;' },
    { name: 'cursor', cat: 'Visual', desc: 'Tipo de cursor del mouse sobre el elemento.', vals: 'default, pointer, text, not-allowed, grab', ex: 'cursor: pointer;' },
    { name: 'direction', cat: 'Typography', desc: 'Dirección del texto.', vals: 'ltr, rtl', ex: 'direction: ltr;' },
    { name: 'display', cat: 'Layout', desc: 'Cómo se renderiza el elemento.', vals: 'block, inline, flex, grid, none, inline-block', ex: 'display: flex;' },
    { name: 'empty-cells', cat: 'Table', desc: 'Mostrar bordes en celdas vacías.', vals: 'show, hide', ex: 'empty-cells: hide;' },
    { name: 'flex', cat: 'Layout', desc: 'Atajo para flex-grow, flex-shrink, flex-basis.', vals: '0 1 auto, 1, 1 1 0%', ex: 'flex: 1;' },
    { name: 'flex-basis', cat: 'Layout', desc: 'Tamaño base del ítem antes de distribuir espacio.', vals: 'auto, 0, 100px, 50%', ex: 'flex-basis: 200px;' },
    { name: 'flex-direction', cat: 'Layout', desc: 'Dirección principal del flex container.', vals: 'row, column, row-reverse, column-reverse', ex: 'flex-direction: column;' },
    { name: 'flex-flow', cat: 'Layout', desc: 'Atajo para flex-direction y flex-wrap.', vals: 'row wrap, column nowrap', ex: 'flex-flow: row wrap;' },
    { name: 'flex-grow', cat: 'Layout', desc: 'Factor de crecimiento del ítem.', vals: '0, 1, 2, 3', ex: 'flex-grow: 1;' },
    { name: 'flex-shrink', cat: 'Layout', desc: 'Factor de encogimiento del ítem.', vals: '0, 1, 2', ex: 'flex-shrink: 0;' },
    { name: 'flex-wrap', cat: 'Layout', desc: 'Si los ítems flex se envuelven.', vals: 'nowrap, wrap, wrap-reverse', ex: 'flex-wrap: wrap;' },
    { name: 'float', cat: 'Layout', desc: 'Flota el elemento a la izquierda o derecha.', vals: 'none, left, right', ex: 'float: left;' },
    { name: 'font', cat: 'Typography', desc: 'Atajo para propiedades de fuente.', vals: '16px/1.5 Arial, bold 14px sans-serif', ex: 'font: bold 16px/1.5 Arial;' },
    { name: 'font-family', cat: 'Typography', desc: 'Familia tipográfica.', vals: 'Arial, "Helvetica Neue", serif', ex: 'font-family: "Segoe UI", sans-serif;' },
    { name: 'font-size', cat: 'Typography', desc: 'Tamaño de la fuente.', vals: '12px, 1.2rem, 100%, medium', ex: 'font-size: 16px;' },
    { name: 'font-style', cat: 'Typography', desc: 'Estilo de la fuente.', vals: 'normal, italic, oblique', ex: 'font-style: italic;' },
    { name: 'font-weight', cat: 'Typography', desc: 'Grosor de la fuente.', vals: 'normal, bold, 100-900', ex: 'font-weight: 600;' },
    { name: 'gap', cat: 'Layout', desc: 'Espacio entre ítems en flex/grid.', vals: '0, 10px, 1rem 2rem', ex: 'gap: 16px;' },
    { name: 'grid-area', cat: 'Layout', desc: 'Asigna un ítem a un área de grid.', vals: '1 / 1 / 3 / 3, header, name', ex: 'grid-area: header;' },
    { name: 'grid-column', cat: 'Layout', desc: 'Columna de inicio y fin en grid.', vals: '1 / 3, span 2, auto', ex: 'grid-column: 1 / 3;' },
    { name: 'grid-template-columns', cat: 'Layout', desc: 'Definición de columnas del grid.', vals: '1fr 2fr, repeat(3, 1fr), auto', ex: 'grid-template-columns: 200px 1fr;' },
    { name: 'grid-template-rows', cat: 'Layout', desc: 'Definición de filas del grid.', vals: 'auto 1fr, repeat(2, 100px)', ex: 'grid-template-rows: 60px 1fr;' },
    { name: 'height', cat: 'Box Model', desc: 'Altura del elemento.', vals: 'auto, 100px, 50vh, fit-content', ex: 'height: 100vh;' },
    { name: 'justify-content', cat: 'Layout', desc: 'Alineación en el eje principal de flex/grid.', vals: 'flex-start, center, flex-end, space-between, space-around', ex: 'justify-content: space-between;' },
    { name: 'left', cat: 'Positioning', desc: 'Posiciona el borde izquierdo desde el padre.', vals: 'auto, 0, 10px, 50%', ex: 'left: 0;' },
    { name: 'letter-spacing', cat: 'Typography', desc: 'Espaciado entre caracteres.', vals: 'normal, 1px, -0.5px, 0.1em', ex: 'letter-spacing: 0.05em;' },
    { name: 'line-height', cat: 'Typography', desc: 'Altura de línea del texto.', vals: 'normal, 1.5, 150%, 2', ex: 'line-height: 1.6;' },
    { name: 'list-style', cat: 'Typography', desc: 'Atajo para estilo de listas.', vals: 'none, disc inside, decimal url()', ex: 'list-style: none;' },
    { name: 'list-style-type', cat: 'Typography', desc: 'Tipo de marcador de la lista.', vals: 'disc, circle, square, decimal, none', ex: 'list-style-type: circle;' },
    { name: 'margin', cat: 'Box Model', desc: 'Margen externo del elemento.', vals: '0, 10px, auto, 10px 20px', ex: 'margin: 0 auto;' },
    { name: 'max-height', cat: 'Box Model', desc: 'Altura máxima del elemento.', vals: 'none, 100px, 50vh', ex: 'max-height: 400px;' },
    { name: 'max-width', cat: 'Box Model', desc: 'Ancho máximo del elemento.', vals: 'none, 1200px, 100%', ex: 'max-width: 960px;' },
    { name: 'min-height', cat: 'Box Model', desc: 'Altura mínima del elemento.', vals: '0, 100px, 100vh', ex: 'min-height: 100vh;' },
    { name: 'min-width', cat: 'Box Model', desc: 'Ancho mínimo del elemento.', vals: '0, 320px', ex: 'min-width: 320px;' },
    { name: 'opacity', cat: 'Visual', desc: 'Nivel de opacidad del elemento.', vals: '0, 0.5, 1', ex: 'opacity: 0.8;' },
    { name: 'order', cat: 'Layout', desc: 'Orden visual de un ítem flex/grid.', vals: '0, 1, -1, 2', ex: 'order: -1;' },
    { name: 'outline', cat: 'Border', desc: 'Línea alrededor fuera del borde.', vals: 'none, 2px solid blue', ex: 'outline: 2px solid #4F46E5;' },
    { name: 'overflow', cat: 'Layout', desc: 'Qué pasa con contenido que desborda.', vals: 'visible, hidden, scroll, auto', ex: 'overflow: hidden;' },
    { name: 'padding', cat: 'Box Model', desc: 'Relleno interno del elemento.', vals: '0, 10px, 10px 20px, 1rem', ex: 'padding: 16px 24px;' },
    { name: 'pointer-events', cat: 'Visual', desc: 'Controla eventos del mouse.', vals: 'auto, none', ex: 'pointer-events: none;' },
    { name: 'position', cat: 'Positioning', desc: 'Tipo de posicionamiento.', vals: 'static, relative, absolute, fixed, sticky', ex: 'position: relative;' },
    { name: 'resize', cat: 'Layout', desc: 'Permite redimensionar el elemento.', vals: 'none, both, horizontal, vertical', ex: 'resize: vertical;' },
    { name: 'right', cat: 'Positioning', desc: 'Posiciona el borde derecho desde el padre.', vals: 'auto, 0, 10px, 50%', ex: 'right: 20px;' },
    { name: 'table-layout', cat: 'Table', desc: 'Algoritmo de layout de la tabla.', vals: 'auto, fixed', ex: 'table-layout: fixed;' },
    { name: 'text-align', cat: 'Typography', desc: 'Alineación horizontal del texto.', vals: 'left, center, right, justify', ex: 'text-align: center;' },
    { name: 'text-decoration', cat: 'Typography', desc: 'Decoración del texto.', vals: 'none, underline, line-through', ex: 'text-decoration: none;' },
    { name: 'text-overflow', cat: 'Typography', desc: 'Cómo se muestra texto que desborda.', vals: 'clip, ellipsis', ex: 'text-overflow: ellipsis;' },
    { name: 'text-shadow', cat: 'Typography', desc: 'Sombra del texto.', vals: 'none, 1px 1px 2px rgba(0,0,0,0.5)', ex: 'text-shadow: 1px 1px 3px rgba(0,0,0,0.2);' },
    { name: 'text-transform', cat: 'Typography', desc: 'Transformación del texto.', vals: 'none, uppercase, lowercase, capitalize', ex: 'text-transform: uppercase;' },
    { name: 'top', cat: 'Positioning', desc: 'Posiciona el borde superior desde el padre.', vals: 'auto, 0, 10px, 50%', ex: 'top: 0;' },
    { name: 'transform', cat: 'Transform', desc: 'Aplica transformaciones 2D/3D.', vals: 'rotate(45deg), scale(1.5), translateX(10px)', ex: 'transform: rotate(10deg);' },
    { name: 'transform-origin', cat: 'Transform', desc: 'Punto de origen de la transformación.', vals: 'center, top left, 50% 50%', ex: 'transform-origin: top left;' },
    { name: 'transition', cat: 'Animation', desc: 'Transición suave entre estados.', vals: 'all 0.3s ease, color 0.5s', ex: 'transition: all 0.3s ease;' },
    { name: 'transition-delay', cat: 'Animation', desc: 'Retraso antes de la transición.', vals: '0s, 0.2s, 500ms', ex: 'transition-delay: 0.1s;' },
    { name: 'transition-duration', cat: 'Animation', desc: 'Duración de la transición.', vals: '0s, 0.3s, 1s', ex: 'transition-duration: 0.5s;' },
    { name: 'transition-property', cat: 'Animation', desc: 'Propiedad CSS a animar.', vals: 'all, opacity, transform, color', ex: 'transition-property: opacity;' },
    { name: 'transition-timing-function', cat: 'Animation', desc: 'Velocidad de la transición.', vals: 'ease, linear, ease-in, ease-out', ex: 'transition-timing-function: ease-in-out;' },
    { name: 'unicode-bidi', cat: 'Typography', desc: 'Control de dirección bidireccional.', vals: 'normal, bidi-override', ex: 'unicode-bidi: bidi-override;' },
    { name: 'vertical-align', cat: 'Typography', desc: 'Alineación vertical del inline.', vals: 'baseline, top, middle, bottom', ex: 'vertical-align: middle;' },
    { name: 'visibility', cat: 'Visual', desc: 'Visibilidad del elemento.', vals: 'visible, hidden, collapse', ex: 'visibility: hidden;' },
    { name: 'white-space', cat: 'Typography', desc: 'Control de espacios en blanco del texto.', vals: 'normal, nowrap, pre, pre-wrap', ex: 'white-space: nowrap;' },
    { name: 'width', cat: 'Box Model', desc: 'Ancho del elemento.', vals: 'auto, 100px, 50vw, 100%', ex: 'width: 100%;' },
    { name: 'word-break', cat: 'Typography', desc: 'Reglas de ruptura de palabras.', vals: 'normal, break-all, keep-all', ex: 'word-break: break-all;' },
    { name: 'word-spacing', cat: 'Typography', desc: 'Espaciado entre palabras.', vals: 'normal, 5px, 0.1em', ex: 'word-spacing: 2px;' },
    { name: 'z-index', cat: 'Positioning', desc: 'Orden de apilamiento.', vals: 'auto, 1, -1, 100', ex: 'z-index: 10;' }
  ];

  const CATS = ['All', ...new Set(PROPERTIES.map(p => p.cat))];

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">CSS Property Reference</h1>
      <p>Referencia completa de propiedades CSS con ejemplos.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="form-group mb-4">
        <label class="form-label">Buscar propiedad</label>
        <input id="css-ref-search" type="text" class="form-control" placeholder="Escribe para buscar... (ej: display, margin)">
      </div>
      <div id="css-ref-tabs" class="flex flex-wrap gap-2 mb-4" style="flex-wrap:wrap;"></div>
      <div id="css-ref-count" style="font-size:12px;color:var(--color-text-muted);margin-bottom:12px;"></div>
      <div id="css-ref-list" style="max-height:600px;overflow-y:auto;"></div>
    </div>`;

  const tabsContainer = document.getElementById('css-ref-tabs');
  const listContainer = document.getElementById('css-ref-list');
  const searchInput = document.getElementById('css-ref-search');
  const countEl = document.getElementById('css-ref-count');

  let activeCat = 'All';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function renderTabs() {
    tabsContainer.innerHTML = CATS.map(function (c) {
      const active = c === activeCat;
      return '<button class="btn btn-sm ' + (active ? 'btn-primary' : 'btn-outline') + ' ripple css-ref-tab" data-cat="' + c + '">' + c + '</button>';
    }).join('');
    tabsContainer.querySelectorAll('.css-ref-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCat = btn.dataset.cat;
        renderTabs();
        renderList();
      });
    });
  }

  function renderList() {
    const query = searchInput.value.toLowerCase().trim();
    let filtered = PROPERTIES;
    if (activeCat !== 'All') filtered = filtered.filter(function (p) { return p.cat === activeCat; });
    if (query) filtered = filtered.filter(function (p) { return p.name.includes(query) || p.desc.toLowerCase().includes(query); });

    countEl.textContent = filtered.length + ' de ' + PROPERTIES.length + ' propiedades';

    listContainer.innerHTML = filtered.map(function (p) {
      return `
        <div class="glass-panel p-4 mb-2" style="cursor:pointer;" onclick="this.querySelector('.css-ref-detail').style.display=this.querySelector('.css-ref-detail').style.display==='none'?'block':'none'">
          <div class="flex justify-between" style="align-items:center;">
            <div><strong style="color:#A5B4FC;">${esc(p.name)}</strong> <span class="badge" style="background:rgba(99,102,241,0.15);color:#A5B4FC;font-size:10px;margin-left:6px;">${esc(p.cat)}</span></div>
          </div>
          <div style="font-size:12px;color:var(--color-text-muted);margin-top:4px;">${esc(p.desc)}</div>
          <div class="css-ref-detail" style="display:none;margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.06);font-size:12px;">
            <div class="mb-2"><span style="color:var(--color-text-muted);">Valores:</span> <code style="font-size:11px;">${esc(p.vals)}</code></div>
            <div><span style="color:var(--color-text-muted);">Ejemplo:</span></div>
            <pre style="background:rgba(0,0,0,0.3);padding:8px;border-radius:6px;margin-top:4px;font-size:11px;font-family:var(--font-family-mono);overflow:auto;">${esc(p.ex)}</pre>
          </div>
        </div>`;
    }).join('');
  }

  searchInput.addEventListener('input', renderList);
  renderTabs();
  renderList();
  console.log('CSS Property Reference initialized');
}