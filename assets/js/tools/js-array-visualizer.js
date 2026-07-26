/** js-array-visualizer.js */
export function init() {
  const METHODS = {
    map: { desc: 'Crea un nuevo array aplicando una función a cada elemento.', syntax: 'array.map(callback)', exInput: '[1, 2, 3, 4, 5]', exCallback: '(item) => item * 2', exResult: '[2, 4, 6, 8, 10]', patterns: ['Duplicar valores', 'Extraer propiedades', 'Convertir formatos'] },
    filter: { desc: 'Crea un nuevo array con los elementos que cumplen una condición.', syntax: 'array.filter(callback)', exInput: '[1, 2, 3, 4, 5, 6]', exCallback: '(item) => item % 2 === 0', exResult: '[2, 4, 6]', patterns: ['Filtrar pares', 'Buscar por valor', 'Eliminar nulos'] },
    reduce: { desc: 'Reduce el array a un solo valor usando una función acumuladora.', syntax: 'array.reduce(callback, inicial)', exInput: '[1, 2, 3, 4, 5]', exCallback: '(acc, item) => acc + item, 0', exResult: '15', patterns: ['Sumar totales', 'Agrupar datos', 'Aplanar arrays'] },
    find: { desc: 'Devuelve el primer elemento que cumple la condición.', syntax: 'array.find(callback)', exInput: '[10, 20, 30, 40]', exCallback: '(item) => item > 15', exResult: '20', patterns: ['Buscar elemento', 'Encontrar por ID', 'Primer resultado'] },
    sort: { desc: 'Ordena los elementos del array (muta el original).', syntax: 'array.sort(callback?)', exInput: '[3, 1, 4, 1, 5, 9]', exCallback: '(a, b) => a - b', exResult: '[1, 1, 3, 4, 5, 9]', patterns: ['Orden numérico', 'Orden alfabético', 'Orden inverso'] },
    forEach: { desc: 'Ejecuta una función por cada elemento (no retorna nada).', syntax: 'array.forEach(callback)', exInput: '["a", "b", "c"]', exCallback: '(item, index) => console.log(index, item)', exResult: '(side effect only)', patterns: ['Iterar elementos', 'Logging', 'DOM updates'] },
    some: { desc: 'Devuelve true si al menos un elemento cumple la condición.', syntax: 'array.some(callback)', exInput: '[1, 3, 5, 7, 8]', exCallback: '(item) => item % 2 === 0', exResult: 'true', patterns: ['Validar existencia', 'Chequeo rápido', 'Condición ANY'] },
    every: { desc: 'Devuelve true si todos los elementos cumplen la condición.', syntax: 'array.every(callback)', exInput: '[2, 4, 6, 8]', exCallback: '(item) => item % 2 === 0', exResult: 'true', patterns: ['Validar todos', 'Chequeo completo', 'Condición ALL'] },
    flat: { desc: 'Aplana un array anidado un nivel de profundidad.', syntax: 'array.flat(depth?)', exInput: '[[1, 2], [3, [4, 5]]]', exCallback: '(default)', exResult: '[1, 2, 3, [4, 5]]', patterns: ['Aplanar 1 nivel', 'Aplanar todo (∞)', 'Limpiar datos'] },
    flatMap: { desc: 'Map + flat(1) en una sola operación.', syntax: 'array.flatMap(callback)', exInput: '["hola mundo", "adiós"]', exCallback: '(item) => item.split(" ")', exResult: '["hola", "mundo", "adiós"]', patterns: ['Split y flatten', 'Mapear y aplanar', 'Transformaciones'] }
  };

  const methodNames = Object.keys(METHODS);

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">JavaScript Array Methods</h1>
      <p>Visualiza y practica métodos de arrays en JavaScript.</p>
    </header>
    <div class="glass-panel p-6 mb-4">
      <div class="form-group mb-4">
        <label class="form-label">Seleccionar método</label>
        <select id="js-method-select" class="form-control">
          ${methodNames.map(function (m) { return '<option value="' + m + '">' + m + '</option>'; }).join('')}
        </select>
      </div>
      <div id="js-method-info" class="glass-panel p-4 mb-4"></div>
    </div>
    <div class="glass-panel p-6 mb-4">
      <h3 style="font-size:0.9rem;" class="mb-3">EJEMPLO INTERACTIVO</h3>
      <div class="form-group mb-3">
        <label class="form-label">Array de entrada (JSON)</label>
        <textarea id="js-arr-input" class="form-control" rows="2" style="font-family:var(--font-family-mono);font-size:13px;" placeholder='[1, 2, 3]'></textarea>
      </div>
      <div class="form-group mb-3">
        <label class="form-label">Callback (función a aplicar)</label>
        <input id="js-arr-callback" type="text" class="form-control" style="font-family:var(--font-family-mono);font-size:13px;" placeholder="(item) => item * 2">
      </div>
      <button id="js-arr-run" class="btn btn-primary ripple mb-4">Ejecutar</button>
      <div id="js-arr-result" class="glass-panel p-4" style="min-height:40px;">
        <span style="color:var(--color-text-muted);font-size:13px;">Configura el array y callback, luego haz clic en Ejecutar.</span>
      </div>
    </div>
    <div class="glass-panel p-6">
      <h3 style="font-size:0.9rem;" class="mb-3">PATRONES COMUNES</h3>
      <div id="js-method-patterns" style="font-size:13px;"></div>
    </div>`;

  const selectEl = document.getElementById('js-method-select');
  const infoEl = document.getElementById('js-method-info');
  const inputEl = document.getElementById('js-arr-input');
  const callbackEl = document.getElementById('js-arr-callback');
  const runBtn = document.getElementById('js-arr-run');
  const resultEl = document.getElementById('js-arr-result');
  const patternsEl = document.getElementById('js-method-patterns');

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function updateUI(method) {
    const m = METHODS[method];
    infoEl.innerHTML = `
      <div style="font-size:13px;line-height:1.8;">
        <div class="mb-2"><strong style="color:#A5B4FC;">${method}</strong></div>
        <div style="color:var(--color-text-muted);margin-bottom:6px;">${esc(m.desc)}</div>
        <div><span style="color:var(--color-text-muted);">Sintaxis:</span> <code style="font-size:12px;">${esc(m.syntax)}</code></div>
      </div>
      <div class="grid gap-4 lg:grid-cols-3 mt-3" style="font-size:12px;">
        <div style="background:rgba(0,0,0,0.3);padding:8px;border-radius:6px;">
          <div style="color:var(--color-text-muted);margin-bottom:4px;">Input:</div>
          <code style="font-size:11px;">${esc(m.exInput)}</code>
        </div>
        <div style="background:rgba(0,0,0,0.3);padding:8px;border-radius:6px;">
          <div style="color:var(--color-text-muted);margin-bottom:4px;">Callback:</div>
          <code style="font-size:11px;">${esc(m.exCallback)}</code>
        </div>
        <div style="background:rgba(0,0,0,0.3);padding:8px;border-radius:6px;">
          <div style="color:var(--color-text-muted);margin-bottom:4px;">Resultado:</div>
          <code style="font-size:11px;">${esc(m.exResult)}</code>
        </div>
      </div>`;

    inputEl.value = m.exInput;
    callbackEl.value = m.exCallback;

    patternsEl.innerHTML = m.patterns.map(function (p) {
      return '<div class="flex" style="align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.06);"><span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:#818CF8;"></span>' + esc(p) + '</div>';
    }).join('');
  }

  runBtn.addEventListener('click', function () {
    let arr;
    try {
      arr = JSON.parse(inputEl.value);
      if (!Array.isArray(arr)) throw new Error('El valor no es un array');
    } catch (e) {
      resultEl.innerHTML = '<span style="color:#FCA5A5;">Error al parsear el array: ' + esc(e.message) + '</span>';
      return;
    }

    const method = selectEl.value;
    const cbStr = callbackEl.value.trim();
    let cb;
    try {
      cb = new Function('return ' + cbStr)();
    } catch (e) {
      resultEl.innerHTML = '<span style="color:#FCA5A5;">Error en el callback: ' + esc(e.message) + '</span>';
      return;
    }

    let output;
    let codeSnippet = '';
    try {
      if (method === 'reduce') {
        const parts = cbStr.split(',');
        const initPart = parts.pop().trim();
        const fnStr = parts.join(',');
        const fn = new Function('return ' + fnStr)();
        const init = eval(initPart);
        output = arr.reduce(fn, init);
        codeSnippet = arr.map(function (item) { return '<span style="color:#A1A1AA;">  </span><span style="color:#86EFAC;">arr</span>.<span style="color:#A5B4FC;">reduce</span>((<span style="color:#FBBF24;">acc</span>, <span style="color:#FBBF24;">item</span>) => ' + esc(cbStr.replace(initPart, '').replace(/,\s*$/, '')) + ', <span style="color:#F97316;">' + esc(String(init)) + '</span>)\n'; }).join('');
      } else if (method === 'forEach') {
        let sideEffects = [];
        const wrappedCb = function () {
          const result = cb.apply(null, arguments);
          sideEffects.push(Array.from(arguments));
          return result;
        };
        arr.forEach(wrappedCb);
        output = '(forEach no retorna valor. Se ejecutó ' + sideEffects.length + ' veces.)';
        codeSnippet = sideEffects.map(function (args, i) {
          return '<span style="color:#A1A1AA;">  </span>Iteración ' + i + ': (<span style="color:#F97316;">' + esc(JSON.stringify(args[0])) + '</span>, <span style="color:#F97316;">' + esc(String(args[1])) + '</span>)\n';
        }).join('');
      } else {
        output = arr[method](cb);
        codeSnippet = '<span style="color:#A5B4FC;">arr</span>.<span style="color:#A5B4FC;">' + method + '</span>((<span style="color:#FBBF24;">item</span>) => ' + esc(cbStr) + ')\n\n<span style="color:#86EFAC;">// Resultado:</span>\n' + esc(JSON.stringify(output));
      }
    } catch (e) {
      resultEl.innerHTML = '<span style="color:#FCA5A5;">Error al ejecutar: ' + esc(e.message) + '</span>';
      return;
    }

    resultEl.innerHTML = `
      <div style="font-size:12px;margin-bottom:8px;"><strong style="color:var(--color-text-muted);">Resultado:</strong></div>
      <pre style="font-family:var(--font-family-mono);font-size:12px;background:rgba(0,0,0,0.3);padding:10px;border-radius:6px;margin:0;white-space:pre-wrap;">${typeof output === 'string' ? esc(output) : esc(JSON.stringify(output, null, 2))}</pre>
      ${codeSnippet ? '<div style="font-size:12px;margin-top:12px;"><strong style="color:var(--color-text-muted);">Código:</strong></div><pre style="font-family:var(--font-family-mono);font-size:11px;background:rgba(0,0,0,0.3);padding:10px;border-radius:6px;margin-top:4px;white-space:pre-wrap;">' + codeSnippet + '</pre>' : ''}`;
  });

  selectEl.addEventListener('change', function () { updateUI(selectEl.value); });
  updateUI(methodNames[0]);
  console.log('JavaScript Array Methods initialized');
}