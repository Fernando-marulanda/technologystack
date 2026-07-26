/**
 * regex-tools.js
 * Regex Playground avanzado: matcher en tiempo real, cheatsheet, explicacion, grupos, capturas, flags.
 */

const CHEATSHEET = [
  { cat: 'Caracteres', items: [
    { sym: '.', desc: 'Cualquier caracter (excepto newline)' },
    { sym: '\\d', desc: 'Digito [0-9]' },
    { sym: '\\w', desc: 'Word char [a-zA-Z0-9_]' },
    { sym: '\\s', desc: 'Whitespace' },
    { sym: '\\b', desc: 'Word boundary' },
    { sym: '\\D', desc: 'No digito' },
    { sym: '\\W', desc: 'No word char' },
    { sym: '\\S', desc: 'No whitespace' }
  ]},
  { cat: 'Cuantificadores', items: [
    { sym: '*', desc: '0 o mas' },
    { sym: '+', desc: '1 o mas' },
    { sym: '?', desc: '0 o 1' },
    { sym: '{n}', desc: 'Exactamente n' },
    { sym: '{n,}', desc: 'n o mas' },
    { sym: '{n,m}', desc: 'Entre n y m' },
    { sym: '*?', desc: 'Lazy (no greedy)' }
  ]},
  { cat: 'Anclas', items: [
    { sym: '^', desc: 'Inicio de linea' },
    { sym: '$', desc: 'Fin de linea' },
    { sym: '\\b', desc: 'Word boundary' }
  ]},
  { cat: 'Grupos', items: [
    { sym: '(abc)', desc: 'Grupo de captura' },
    { sym: '(?:abc)', desc: 'Grupo sin captura' },
    { sym: '(?<name>abc)', desc: 'Grupo con nombre' },
    { sym: '(?=abc)', desc: 'Lookahead positivo' },
    { sym: '(?!abc)', desc: 'Lookahead negativo' },
    { sym: '(?<=abc)', desc: 'Lookbehind positivo' },
    { sym: '(?<!abc)', desc: 'Lookbehind negativo' }
  ]},
  { cat: 'Clases', items: [
    { sym: '[abc]', desc: 'a, b o c' },
    { sym: '[^abc]', desc: 'No a, b, c' },
    { sym: '[a-z]', desc: 'Rango a-z' },
    { sym: '[a-zA-Z]', desc: 'Letras' }
  ]},
  { cat: 'Flags', items: [
    { sym: 'g', desc: 'Global (todas las coincidencias)' },
    { sym: 'i', desc: 'Case insensitive' },
    { sym: 'm', desc: 'Multiline' },
    { sym: 's', desc: 'Dotall (.) matcha newline' },
    { sym: 'u', desc: 'Unicode' }
  ]}
];

const SAMPLES = [
  { title: 'Email', pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}', text: 'test@example.com\ninvalid@\nuser.name+tag@domain.co' },
  { title: 'URL', pattern: 'https?:\\/\\/[\\w.-]+\\.[a-zA-Z]{2,}(\\/\\S*)?', text: 'https://example.com\nhttp://test.org/path?q=1\nnot a url' },
  { title: 'Telefono', pattern: '\\+?\\d{1,3}[-.\\s]?\\(?\\d{1,4}\\)?[-.\\s]?\\d{1,4}[-.\\s]?\\d{1,4}', text: '+34 612 345 678\n(555) 123-4567\n12345' },
  { title: 'IP', pattern: '\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b', text: '192.168.1.1\n10.0.0.255\n999.999.999.999' },
  { title: 'Fecha', pattern: '\\d{4}[-/]\\d{2}[-/]\\d{2}', text: '2025-01-15\n2024/12/31\n15-01-2025' },
  { title: 'HTML Tag', pattern: '<\\/?([a-z][a-z0-9]*)\\b[^>]*>', text: '<div class="test">\n</div>\n<img src="pic.jpg" />' }
];

export function render(pg, container) {
  container.innerHTML = `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category || 'Programming'}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="pg-regex-tools">
      <div class="pg-regex-main">
        <div class="pg-regex-input-area">
          <div class="pg-regex-pattern-row">
            <span class="pg-regex-slash">/</span>
            <input type="text" class="pg-regex-input" id="pg-regex-pattern" value="${escapeAttr(pg.defaultCode || '')}" placeholder="Expresion regular...">
            <span class="pg-regex-slash">/</span>
            <input type="text" class="pg-regex-flags" id="pg-regex-flags" value="g" placeholder="flags">
          </div>
          <div class="pg-regex-error" id="pg-regex-error"></div>
        </div>
        <div class="pg-regex-body">
          <div class="pg-regex-text-area">
            <div class="playground-pane-header">
              <span>Texto de prueba</span>
              <span id="pg-regex-match-count" class="text-muted">0 coincidencias</span>
            </div>
            <div class="pg-regex-editor-wrapper">
              <div class="pg-regex-highlighted" id="pg-regex-highlighted"></div>
              <textarea class="pg-regex-textarea" id="pg-regex-text" spellcheck="false" placeholder="Escribe el texto a probar...">test@example.com
invalid@
user.name+tag@domain.co
support@techstack.dev
not-an-email</textarea>
            </div>
          </div>
          <div class="pg-regex-result-area">
            <div class="playground-pane-header">
              <span>Coincidencias</span>
              <button class="btn btn-outline btn-sm" id="pg-regex-copy" style="padding:2px 8px;font-size:11px;">Copiar</button>
            </div>
            <div class="playground-result-output" id="pg-regex-matches"></div>
            <div class="playground-pane-header" style="margin-top:1px;">
              <span>Explicacion</span>
            </div>
            <div class="playground-result-output" id="pg-regex-explain" style="font-size:12px;"></div>
          </div>
        </div>
        <div class="pg-regex-samples">
          <h4>Ejemplos rapidos</h4>
          <div class="flex gap-2 flex-wrap">
            ${SAMPLES.map(s => `<button class="btn btn-outline btn-sm pg-regex-sample-btn" data-pattern="${escapeAttr(s.pattern)}" data-text="${escapeAttr(s.text)}">${s.title}</button>`).join('')}
          </div>
        </div>
      </div>
      <div class="pg-regex-cheatsheet">
        <h4>Cheatsheet</h4>
        ${CHEATSHEET.map(cat => `
          <div class="pg-cheat-cat">
            <h5>${cat.cat}</h5>
            ${cat.items.map(it => `<div class="pg-cheat-item"><code>${escapeHtml(it.sym)}</code><span>${it.desc}</span></div>`).join('')}
          </div>
        `).join('')}
      </div>
    </div>
  `;

  const patternInput = document.getElementById('pg-regex-pattern');
  const flagsInput = document.getElementById('pg-regex-flags');
  const textArea = document.getElementById('pg-regex-text');
  const highlighted = document.getElementById('pg-regex-highlighted');
  const matchesEl = document.getElementById('pg-regex-matches');
  const explainEl = document.getElementById('pg-regex-explain');
  const errorEl = document.getElementById('pg-regex-error');
  const matchCount = document.getElementById('pg-regex-match-count');

  function escapeHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function testRegex() {
    const pattern = patternInput.value;
    const flags = flagsInput.value;
    const text = textArea.value;
    errorEl.textContent = '';
    matchesEl.innerHTML = '';
    explainEl.innerHTML = '';

    if (!pattern) {
      highlighted.innerHTML = escapeHtml(text);
      matchCount.textContent = '0 coincidencias';
      return;
    }

    let regex;
    try {
      regex = new RegExp(pattern, flags);
    } catch (e) {
      errorEl.textContent = e.message;
      highlighted.innerHTML = escapeHtml(text);
      matchCount.textContent = 'Error';
      return;
    }

    const matches = [];
    let match;
    if (flags.includes('g')) {
      while ((match = regex.exec(text)) !== null) {
        matches.push({ value: match[0], index: match.index, groups: match.slice(1), namedGroups: match.groups });
        if (match[0].length === 0) regex.lastIndex++;
      }
    } else {
      match = regex.exec(text);
      if (match) matches.push({ value: match[0], index: match.index, groups: match.slice(1), namedGroups: match.groups });
    }

    matchCount.textContent = `${matches.length} coincidencia${matches.length !== 1 ? 's' : ''}`;

    let html = '';
    let lastIdx = 0;
    matches.forEach((m, i) => {
      html += escapeHtml(text.substring(lastIdx, m.index));
      html += `<mark class="pg-regex-match" title="Coincidencia ${i + 1}">${escapeHtml(m.value)}</mark>`;
      lastIdx = m.index + m.value.length;
    });
    html += escapeHtml(text.substring(lastIdx));
    highlighted.innerHTML = html;

    if (matches.length > 0) {
      let matchHtml = matches.map((m, i) => {
        let row = `<div class="pg-match-item"><span class="pg-match-idx">#${i + 1}</span> <span class="pg-match-val">"${escapeHtml(m.value)}"</span> <span class="pg-match-pos">pos ${m.index}</span>`;
        if (m.groups.length > 0) {
          row += `<div class="pg-match-groups">`;
          m.groups.forEach((g, gi) => {
            row += `<span class="pg-match-group">Grupo ${gi + 1}: "${escapeHtml(g || '')}"</span>`;
          });
          if (m.namedGroups) {
            Object.entries(m.namedGroups).forEach(([name, val]) => {
              row += `<span class="pg-match-group">${name}: "${escapeHtml(val || '')}"</span>`;
            });
          }
          row += `</div>`;
        }
        row += `</div>`;
        return row;
      }).join('');
      matchesEl.innerHTML = matchHtml;
    }

    explainEl.innerHTML = explainPattern(pattern);
  }

  function explainPattern(pattern) {
    if (!pattern) return '';
    const tokens = [];
    let i = 0;
    while (i < pattern.length) {
      const ch = pattern[i];
      if (ch === '\\' && i + 1 < pattern.length) {
        const next = pattern[i + 1];
        const map = { d: 'Digito [0-9]', D: 'No digito', w: 'Word char [a-zA-Z0-9_]', W: 'No word char', s: 'Whitespace', S: 'No whitespace', b: 'Word boundary', B: 'No word boundary', n: 'Salto de linea', t: 'Tabulacion' };
        tokens.push({ token: `\\${next}`, desc: map[next] || `Escapado: ${next}` });
        i += 2;
      } else if (ch === '[') {
        const end = pattern.indexOf(']', i + 1);
        if (end !== -1) { tokens.push({ token: pattern.substring(i, end + 1), desc: 'Clase de caracteres' }); i = end + 1; }
        else { tokens.push({ token: ch, desc: 'Inicio de clase' }); i++; }
      } else if (ch === '(') {
        if (pattern.substring(i, i + 3) === '(?:') { tokens.push({ token: '(?:', desc: 'Grupo sin captura' }); i += 3; }
        else if (pattern.substring(i, i + 3) === '(?=') { tokens.push({ token: '(?=', desc: 'Lookahead positivo' }); i += 3; }
        else if (pattern.substring(i, i + 3) === '(?!') { tokens.push({ token: '(?!', desc: 'Lookahead negativo' }); i += 3; }
        else { tokens.push({ token: '(', desc: 'Grupo de captura' }); i++; }
      } else if (ch === ')') { tokens.push({ token: ')', desc: 'Fin de grupo' }); i++; }
      else if (ch === '{') {
        const end = pattern.indexOf('}', i + 1);
        if (end !== -1) { tokens.push({ token: pattern.substring(i, end + 1), desc: `Repeticion: ${pattern.substring(i + 1, end)}` }); i = end + 1; }
        else { tokens.push({ token: ch, desc: 'Curva literal' }); i++; }
      }
      else {
        const map = { '^': 'Inicio de linea', '$': 'Fin de linea', '.': 'Cualquier caracter', '*': '0 o mas (greedy)', '+': '1 o mas (greedy)', '?': '0 o 1 (opcional)', '|': 'OR (alternativa)' };
        tokens.push({ token: ch, desc: map[ch] || `Literal: "${ch}"` });
        i++;
      }
    }
    return tokens.map(t => `<div class="pg-explain-token"><code>${escapeHtml(t.token)}</code> <span>${t.desc}</span></div>`).join('');
  }

  function escapeAttr(s) { return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  patternInput.addEventListener('input', testRegex);
  flagsInput.addEventListener('input', testRegex);
  textArea.addEventListener('input', () => { testRegex(); try { localStorage.setItem(`pg-${pg.slug}-text`, textArea.value); } catch {} });

  document.querySelectorAll('.pg-regex-sample-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      patternInput.value = btn.dataset.pattern;
      textArea.value = btn.dataset.text;
      testRegex();
    });
  });

  document.getElementById('pg-regex-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(matchesEl.textContent); if (window.showToast) window.showToast('Copiado', 'success'); } catch {}
  });

  try {
    const savedText = localStorage.getItem(`pg-${pg.slug}-text`);
    if (savedText) textArea.value = savedText;
  } catch {}

  textArea.addEventListener('scroll', () => { highlighted.scrollTop = textArea.scrollTop; highlighted.scrollLeft = textArea.scrollLeft; });

  testRegex();
}
