/**
 * regex-cheatsheet.js
 * Referencia completa de expresiones regulares con ejemplos.
 */
export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  const DATA = {
    'Caracteres': [
      { pattern: '.', desc: 'Cualquier carácter excepto salto de línea', example: 'h.la', match: 'hola' },
      { pattern: '\\d', desc: 'Dígito [0-9]', example: 'a\\d', match: 'a3' },
      { pattern: '\\D', desc: 'No dígito', example: '\\Da', match: 'ba' },
      { pattern: '\\w', desc: 'Carácter de palabra [a-zA-Z0-9_]', example: '\\w+', match: 'hola_123' },
      { pattern: '\\W', desc: 'No carácter de palabra', example: '\\W+', match: '!@#' },
      { pattern: '\\s', desc: 'Espacio en blanco', example: 'h\\so', match: 'h o' },
      { pattern: '\\S', desc: 'No espacio en blanco', example: '\\S+', match: 'texto' },
    ],
    'Cuantificadores': [
      { pattern: '*', desc: 'Cero o más veces', example: 'ab*c', match: 'ac, abc, abbc' },
      { pattern: '+', desc: 'Una o más veces', example: 'ab+c', match: 'abc, abbc (no ac)' },
      { pattern: '?', desc: 'Cero o una vez', example: 'colou?r', match: 'color, colour' },
      { pattern: '{n}', desc: 'Exactamente n veces', example: '\\d{3}', match: '123' },
      { pattern: '{n,}', desc: 'n o más veces', example: '\\d{2,}', match: '12, 123, 1234' },
      { pattern: '{n,m}', desc: 'Entre n y m veces', example: '\\d{2,4}', match: '12, 123, 1234' },
      { pattern: '*?', desc: 'Cuantificador no codicioso (mínimo)', example: 'a.*?b', match: 'axb en axxxb' },
    ],
    'Anclas': [
      { pattern: '^', desc: 'Inicio de línea', example: '^Hello', match: 'Hello World' },
      { pattern: '$', desc: 'Fin de línea', example: 'World$', match: 'Hello World' },
      { pattern: '\\b', desc: 'Límite de palabra', example: '\\bword\\b', match: 'word in a word' },
      { pattern: '\\B', desc: 'No límite de palabra', example: '\\Bworld\\B', match: 'world en substring' },
    ],
    'Grupos': [
      { pattern: '(abc)', desc: 'Grupo de captura', example: '(\\d+)', match: '123 captura "123"' },
      { pattern: '(?:abc)', desc: 'Grupo sin captura', example: '(?:http|https)://', match: 'https://' },
      { pattern: '(?<name>abc)', desc: 'Grupo con nombre', example: '(?<a>\\d+)', match: '123 → grupo "a"' },
      { pattern: '\\1', desc: 'Referencia a grupo capturado', example: '(\\w+) \\1', match: 'hola hola' },
      { pattern: 'a|b', desc: 'Alternancia (o)', example: 'cat|dog', match: 'cat o dog' },
    ],
    'Clases de caracteres': [
      { pattern: '[abc]', desc: 'a, b o c', example: '[aeiou]', match: 'a, e, o' },
      { pattern: '[^abc]', desc: 'No a, b ni c', example: '[^aeiou]', match: 'b, c, d' },
      { pattern: '[a-z]', desc: 'Rango de a a z', example: '[a-z]+', match: 'hola' },
      { pattern: '[A-Z]', desc: 'Mayúsculas', example: '[A-Z]+', match: 'HOLA' },
      { pattern: '[0-9]', desc: 'Dígitos', example: '[0-9]+', match: '12345' },
    ],
    'Lookaround': [
      { pattern: '(?=abc)', desc: 'Lookahead positivo', example: '\\w+(?=!)', match: 'hola!' → "hola"' },
      { pattern: '(?!abc)', desc: 'Lookahead negativo', example: '\\d+(?!px)', match: '12em → "12"' },
      { pattern: '(?<=abc)', desc: 'Lookbehind positivo', example: '(?<=\\$)\\d+', match: '$50 → "50"' },
      { pattern: '(?<!abc)', desc: 'Lookbehind negativo', example: '(?<!\\$)\\d+', match: '€50 → "50"' },
    ],
    'Flags': [
      { pattern: 'g', desc: 'Búsqueda global (todas las coincidencias)', example: '/a/g', match: 'bana → ["a","a","a"]' },
      { pattern: 'i', desc: 'Ignorar mayúsculas/minúsculas', example: '/hello/i', match: 'HeLLo' },
      { pattern: 'm', desc: 'Multilínea (^ y $ por línea)', example: /^test/m, match: 'linea1\\ntest' },
      { pattern: 's', desc: 'DotAll (. incluye \\n)', example: '/.*/s', match: 'linea1\\nlinea2' },
    ],
  };

  const categories = Object.keys(DATA);
  let activeCategory = categories[0];
  let searchQuery = '';

  function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function render() {
    const filtered = searchQuery
      ? categories.flatMap(cat => DATA[cat].map(r => ({ ...r, category: cat })).filter(r =>
          r.pattern.toLowerCase().includes(searchQuery) ||
          r.desc.toLowerCase().includes(searchQuery) ||
          r.example.toLowerCase().includes(searchQuery)))
      : DATA[activeCategory].map(r => ({ ...r, category: activeCategory }));

    const rows = (searchQuery ? filtered : DATA[activeCategory])
      .map(r => `
        <tr style="border-bottom:1px solid rgba(255,255,255,0.05);cursor:pointer;" class="rc-row" data-pattern="${esc(r.pattern)}">
          <td style="padding:10px 14px;font-family:var(--font-family-mono);color:#FFCB6B;font-weight:600;font-size:14px;">${esc(r.pattern)}</td>
          <td style="padding:10px 14px;color:var(--color-text);">${esc(r.desc)}</td>
          <td style="padding:10px 14px;font-family:var(--font-family-mono);color:#C3E88D;font-size:13px;">${esc(r.example)}</td>
          <td style="padding:10px 14px;font-family:var(--font-family-mono);color:#89DDFF;font-size:13px;">${esc(r.match)}</td>
        </tr>`).join('');

    const tabs = categories.map(cat =>
      `<button class="btn btn-sm ${cat === activeCategory && !searchQuery ? 'btn-primary' : 'btn-outline'} rc-tab" data-cat="${esc(cat)}">${esc(cat)}</button>`
    ).join('');

    document.getElementById('rc-tabs').innerHTML = tabs;
    document.getElementById('rc-body').innerHTML = rows || '<tr><td colspan="4" style="padding:20px;text-align:center;color:var(--color-text-muted);">Sin resultados</td></tr>';

    document.querySelectorAll('.rc-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        activeCategory = tab.dataset.cat;
        searchQuery = '';
        const searchInput = document.getElementById('rc-search');
        if (searchInput) searchInput.value = '';
        render();
      });
    });

    document.querySelectorAll('.rc-row').forEach(row => {
      row.addEventListener('click', () => {
        navigator.clipboard.writeText(row.dataset.pattern);
        row.style.background = 'rgba(59,130,246,0.15)';
        setTimeout(() => { row.style.background = ''; }, 500);
      });
    });
  }

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Regex Cheatsheet</h1>
      <p>Referencia completa de expresiones regulares con ejemplos.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="form-group mb-4">
        <div class="flex gap-3 items-center mb-4">
          <input type="text" id="rc-search" class="form-control" placeholder="Buscar patrón, descripción o ejemplo..." style="flex:1;">
          <span class="badge" style="font-size:11px;">Haz clic en un patrón para copiarlo</span>
        </div>
        <div id="rc-tabs" class="flex gap-2 flex-wrap mb-4"></div>
      </div>
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <thead>
            <tr style="border-bottom:2px solid rgba(255,255,255,0.1);">
              <th style="padding:10px 14px;text-align:left;color:var(--color-text-muted);font-weight:600;">Patrón</th>
              <th style="padding:10px 14px;text-align:left;color:var(--color-text-muted);font-weight:600;">Descripción</th>
              <th style="padding:10px 14px;text-align:left;color:var(--color-text-muted);font-weight:600;">Ejemplo</th>
              <th style="padding:10px 14px;text-align:left;color:var(--color-text-muted);font-weight:600;">Resultado</th>
            </tr>
          </thead>
          <tbody id="rc-body"></tbody>
        </table>
      </div>
    </div>`;

  const searchInput = document.getElementById('rc-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      render();
    });
  }

  render();
  console.log('Regex Cheatsheet initialized');
}
