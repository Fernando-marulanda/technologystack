/** regex-builder.js */
export function init() {
  const blocks = [
    { category: 'Caracteres', items: [
      { label: 'Dígito', pattern: '\\d', desc: 'Cualquier dígito (0-9)' },
      { label: 'No dígito', pattern: '\\D', desc: 'Cualquier carácter que no sea dígito' },
      { label: 'Letra', pattern: '[a-zA-Z]', desc: 'Cualquier letra mayúscula o minúscula' },
      { label: 'Palabra', pattern: '\\w', desc: 'Letra, dígito o guión bajo' },
      { label: 'No palabra', pattern: '\\W', desc: 'Cualquier carácter que no sea letra, dígito ni guión bajo' },
      { label: 'Espacio', pattern: '\\s', desc: 'Espacio en blanco, tab, newline, etc.' },
      { label: 'No espacio', pattern: '\\S', desc: 'Cualquier carácter que no sea espacio en blanco' },
      { label: 'Cualquier cosa', pattern: '.', desc: 'Cualquier carácter excepto newline' },
      { label: 'Newline', pattern: '\\n', desc: 'Salto de línea' },
      { label: 'Tab', pattern: '\\t', desc: 'Tabulador' }
    ]},
    { category: 'Cuantificadores', items: [
      { label: '*', pattern: '*', desc: '0 o más repeticiones' },
      { label: '+', pattern: '+', desc: '1 o más repeticiones' },
      { label: '?', pattern: '?', desc: '0 o 1 repetición (opcional)' },
      { label: '{n}', pattern: '{3}', desc: 'Exactamente n repeticiones' },
      { label: '{n,}', pattern: '{3,}', desc: '3 o más repeticiones' },
      { label: '{n,m}', pattern: '{2,5}', desc: 'Entre 2 y 5 repeticiones' },
      { label: 'Lazy?', pattern: '+?', desc: 'Cuantificador perezoso (mínimo posible)' }
    ]},
    { category: 'Anclas', items: [
      { label: 'Inicio ^', pattern: '^', desc: 'Inicio de la cadena' },
      { label: 'Fin $', pattern: '$', desc: 'Fin de la cadena' },
      { label: 'Borde palabra', pattern: '\\b', desc: 'Límite de palabra' }
    ]},
    { category: 'Grupos', items: [
      { label: 'Grupo ()', pattern: '()', desc: 'Grupo de captura' },
      { label: 'No captura', pattern: '(?:)', desc: 'Grupo sin captura' },
      { label: 'Named', pattern: '(?<name>)', desc: 'Grupo con nombre' },
      { label: 'Alternación |', pattern: '|', desc: 'O alternativa' }
    ]},
    { category: 'Clases', items: [
      { label: 'Clase []', pattern: '[]', desc: 'Clase de caracteres' },
      { label: 'Negar [^]', pattern: '[^]', desc: 'Negación de clase' },
      { label: 'Rango [a-z]', pattern: '[a-z]', desc: 'Rango de caracteres' },
      { label: 'Números [0-9]', pattern: '[0-9]', desc: 'Rango de dígitos' }
    ]},
    { category: 'Atajos', items: [
      { label: 'Email', pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}', desc: 'Patrón de email' },
      { label: 'URL', pattern: 'https?:\\/\\/[\\w\\-]+(\\.[\\w\\-]+)+[/\\w\\-.~:/?#[@]!$&\'()*+,;=%]*', desc: 'Patrón de URL' },
      { label: 'IPv4', pattern: '\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b', desc: 'Dirección IPv4' },
      { label: 'Teléfono MX', pattern: '\\+?52\\s?\\d{2}\\s?\\d{4}\\s?\\d{4}', desc: 'Teléfono México' },
      { label: 'Fecha', pattern: '\\d{4}-\\d{2}-\\d{2}', desc: 'Fecha YYYY-MM-DD' },
      { label: 'Hex Color', pattern: '#[0-9a-fA-F]{6}', desc: 'Color hexadecimal' }
    ]}
  ];

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Regex Builder</h1><p>Construye expresiones regulares con asistencia visual.</p></header>
    <div class="glass-panel p-6 max-w-4xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">Patrón Regex</label>
        <div class="flex gap-2">
          <input id="rb-pattern" class="form-control" style="font-family:var(--font-family-mono);font-size:14px;flex:1;" value="" placeholder="Haz clic en los botones o escribe directamente..." oninput="rbUpdate()">
          <input id="rb-flags" class="form-control" style="width:80px;font-family:var(--font-family-mono);" value="gi" placeholder="gi" oninput="rbUpdate()">
          <button class="btn btn-secondary" onclick="rbCopy()">Copiar</button>
        </div>
      </div>

      <div class="mb-4" id="rb-blocks">
        ${blocks.map(cat => `
          <div class="mb-3">
            <h3 class="form-label mb-1" style="font-size:12px;color:var(--color-text-muted);text-transform:uppercase;">${cat.category}</h3>
            <div class="flex flex-wrap gap-1">
              ${cat.items.map(item => `<button class="btn btn-sm btn-outline" style="font-size:12px;padding:4px 8px;font-family:var(--font-family-mono);" onclick="rbInsert('${item.pattern.replace(/'/g, "\\'").replace(/\\/g, "\\\\")}')" title="${item.desc}">${item.label}</button>`).join('')}
            </div>
          </div>`).join('')}
      </div>

      <div class="form-group mb-4">
        <label class="form-label">Texto de prueba</label>
        <textarea id="rb-test" class="form-control" rows="4" oninput="rbUpdate()" placeholder="Escribe el texto contra el cual probar la regex..."></textarea>
      </div>

      <div class="form-group mb-4">
        <label class="form-label">Resultado (resaltado)</label>
        <div id="rb-highlighted" class="glass-panel p-4" style="min-height:48px;white-space:pre-wrap;word-break:break-all;font-family:var(--font-family-mono);font-size:13px;"></div>
      </div>

      <div class="form-group mb-4">
        <label class="form-label">Coincidencias</label>
        <div id="rb-matches" class="glass-panel p-4" style="min-height:32px;"></div>
      </div>

      <div class="form-group">
        <label class="form-label">Explicación del patrón</label>
        <div id="rb-explain" class="glass-panel p-4" style="min-height:32px;"></div>
      </div>
    </div>`;

  console.log('Regex Builder initialized');

  window.rbInsert = function(pattern) {
    const input = document.getElementById('rb-pattern');
    const start = input.selectionStart;
    const end = input.selectionEnd;
    const val = input.value;
    input.value = val.substring(0, start) + pattern + val.substring(end);
    input.focus();
    input.setSelectionRange(start + pattern.length, start + pattern.length);
    rbUpdate();
  };

  window.rbCopy = function() {
    const pattern = document.getElementById('rb-pattern').value;
    const flags = document.getElementById('rb-flags').value;
    navigator.clipboard.writeText(`/${pattern}/${flags}`);
  };

  window.rbUpdate = function() {
    const pattern = document.getElementById('rb-pattern').value;
    const flags = document.getElementById('rb-flags').value;
    const text = document.getElementById('rb-test').value;
    const highlighted = document.getElementById('rb-highlighted');
    const matchesDiv = document.getElementById('rb-matches');
    const explainDiv = document.getElementById('rb-explain');

    if (!pattern) {
      highlighted.innerHTML = '<span class="text-muted">Ingresa un patrón para ver los resultados.</span>';
      matchesDiv.innerHTML = '';
      explainDiv.innerHTML = '';
      return;
    }

    try {
      const re = new RegExp(pattern, flags);
      const matches = text ? [...text.matchAll(new RegExp(pattern, flags.includes('g') ? flags : flags + 'g'))] : [];

      if (text && matches.length) {
        let html = '';
        let lastIdx = 0;
        const sortedMatches = [...text.matchAll(new RegExp(pattern, flags.includes('g') ? flags : flags + 'g'))];
        sortedMatches.forEach(m => {
          html += escapeHtml(text.substring(lastIdx, m.index));
          html += `<mark style="background:rgba(59,130,246,0.3);color:var(--color-primary);padding:1px 2px;border-radius:2px;">${escapeHtml(m[0])}</mark>`;
          lastIdx = m.index + m[0].length;
        });
        html += escapeHtml(text.substring(lastIdx));
        highlighted.innerHTML = html;
      } else if (text) {
        highlighted.innerHTML = '<span style="color:var(--color-error);">Sin coincidencias</span>';
      } else {
        highlighted.innerHTML = '<span class="text-muted">Escribe texto de prueba para ver resaltado.</span>';
      }

      if (matches.length) {
        matchesDiv.innerHTML = `<p style="color:var(--color-secondary);margin-bottom:8px;">${matches.length} coincidencia(s)</p>` +
          matches.map((m, i) => `<div class="flex gap-3 items-center mb-1" style="padding:4px 0;border-bottom:1px solid var(--color-border);">
            <span class="badge" style="font-size:10px;">#${i + 1}</span>
            <code style="font-family:var(--font-family-mono);font-size:13px;color:var(--color-primary);">${escapeHtml(m[0])}</code>
            <span style="font-size:11px;color:var(--color-text-muted);">índice: ${m.index}</span>
            ${m.length > 1 ? `<span style="font-size:11px;color:var(--color-text-muted);">grupos: [${m.slice(1).map(g => `"${g}"`).join(', ')}]</span>` : ''}
          </div>`).join('');
      } else {
        matchesDiv.innerHTML = text ? '<span style="color:var(--color-error);">Sin coincidencias</span>' : '';
      }

      explainDiv.innerHTML = rbExplain(pattern);

    } catch (e) {
      highlighted.innerHTML = `<span style="color:var(--color-error);">Error: ${e.message}</span>`;
      matchesDiv.innerHTML = '';
      explainDiv.innerHTML = '';
    }
  };

  function rbExplain(pattern) {
    const explanations = [];
    let i = 0;
    while (i < pattern.length) {
      const ch = pattern[i];
      const rest = pattern.substring(i);

      if (ch === '\\' && i + 1 < pattern.length) {
        const next = pattern[i + 1];
        const map = {
          'd': 'Un dígito (0-9)', 'D': 'Un carácter que no es dígito',
          'w': 'Una palabra (letra, dígito, _)', 'W': 'Un carácter que no es palabra',
          's': 'Un espacio en blanco', 'S': 'Un carácter que no es espacio',
          'n': 'Un salto de línea', 't': 'Un tabulador',
          'b': 'Un límite de palabra', 'B': 'Un límite que no es de palabra',
          '.': 'Un punto literal'
        };
        explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">\\${next}</span> → ${map[next] || `Escape del carácter ${next}`}`);
        i += 2;
      } else if (ch === '^') {
        explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">^</span> → Inicio de la cadena`);
        i++;
      } else if (ch === '$') {
        explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">$</span> → Fin de la cadena`);
        i++;
      } else if (ch === '.') {
        explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">.</span> → Cualquier carácter`);
        i++;
      } else if (ch === '*') {
        explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">*</span> → 0 o más del elemento anterior`);
        i++;
      } else if (ch === '+') {
        explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">+</span> → 1 o más del elemento anterior`);
        i++;
      } else if (ch === '?') {
        explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">?</span> → 0 o 1 del elemento anterior (opcional)`);
        i++;
      } else if (ch === '{') {
        const end = rest.indexOf('}');
        if (end > 0) {
          const inner = rest.substring(1, end);
          if (inner.includes(',')) {
            const [min, max] = inner.split(',');
            explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">{${inner}}</span> → Entre ${min || '0'} y ${max || '∞'} repeticiones`);
          } else {
            explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">{${inner}}</span> → Exactamente ${inner} repeticiones`);
          }
          i += end + 1;
        } else {
          explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">{</span> → Carácter literal {`);
          i++;
        }
      } else if (ch === '|') {
        explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">|</span> → Alternativa (OR)`);
        i++;
      } else if (ch === '(') {
        let groupType = 'Grupo de captura';
        if (rest.startsWith('(?:')) { groupType = 'Grupo sin captura'; i += 3; }
        else if (rest.startsWith('(?=')) { groupType = 'Lookahead positivo'; i += 3; }
        else if (rest.startsWith('(?!')) { groupType = 'Lookahead negativo'; i += 3; }
        else if (rest.startsWith('(?<=')) { groupType = 'Lookbehind positivo'; i += 4; }
        else if (rest.startsWith('(?<!')) { groupType = 'Lookbehind negativo'; i += 4; }
        else if (rest.startsWith('(?<')) {
          const nameEnd = rest.indexOf('>');
          if (nameEnd > 0) {
            groupType = `Grupo con nombre: ${rest.substring(2, nameEnd)}`;
            i = nameEnd + 1;
          } else { i++; }
        } else { i++; }
        explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">(</span> → ${groupType}`);
      } else if (ch === ')') {
        explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">)</span> → Fin del grupo`);
        i++;
      } else if (ch === '[') {
        const end = rest.indexOf(']');
        if (end > 0) {
          const inner = rest.substring(1, end);
          const isNeg = inner.startsWith('^');
          explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">[${rest.substring(0, end + 1)}]</span> → Clase${isNeg ? ' negada de' : ' de'} caracteres: ${inner.replace('^', '')}`);
          i += end + 1;
        } else {
          explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">[</span> → Carácter literal [`);
          i++;
        }
      } else if (ch === ']') {
        explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">]</span> → Carácter literal ]`);
        i++;
      } else {
        let word = '';
        while (i < pattern.length && !'\\^$.*+?{}[]()|'.includes(pattern[i])) {
          word += pattern[i];
          i++;
        }
        if (word) {
          explanations.push(`<span style="color:var(--color-primary);font-family:var(--font-family-mono);">${escapeHtml(word)}</span> → Literal "${escapeHtml(word)}"`);
        }
      }
    }

    return explanations.length ? explanations.map(e => `<div style="padding:4px 0;border-bottom:1px solid var(--color-border);font-size:13px;">${e}</div>`).join('') : '<span class="text-muted">Escribe un patrón para ver la explicación.</span>';
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  rbUpdate();
}
