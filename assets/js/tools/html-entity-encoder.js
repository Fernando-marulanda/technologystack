/** html-entity-encoder.js */
export function init() {
  const ENTITY_MAP = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
    '/': '&#x2F;',
    '`': '&#x60;',
    '=': '&#x3D;',
    '!': '&#33;',
    '@': '&#64;',
    '#': '#',
    '$': '&#36;',
    '%': '&#37;',
    '(': '&#40;',
    ')': '&#41;',
    '*': '&#42;',
    '+': '&#43;',
    ',': '&#44;',
    '.': '&#46;',
    ':': '&#58;',
    ';': '&#59;',
    '<': '&lt;',
    '>': '&gt;',
    '?': '&#63;',
    '[': '&#91;',
    '\\': '&#92;',
    ']': '&#93;',
    '^': '&#94;',
    '_': '&#95;',
    '{': '&#123;',
    '|': '&#124;',
    '}': '&#125;',
    '~': '&#126;',
    ' ': '&nbsp;',
    '\n': '&#10;',
    '\t': '&#9;',
    '\r': ''
  };

  const REVERSE_MAP = {};
  Object.entries(ENTITY_MAP).forEach(([char, entity]) => {
    if (entity.startsWith('&') || entity.startsWith('&#')) {
      REVERSE_MAP[entity] = char;
    }
  });

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">HTML Entity Encoder</h1>
      <p>Codifica y decodifica entidades HTML automáticamente.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="form-group mb-4">
        <label class="form-label">Texto de entrada</label>
        <textarea id="he-input" class="form-control" rows="5" placeholder="Ingresa texto para codificar o decodificar..." oninput="countEntities()" style="font-family:var(--font-family-mono);font-size:13px;"></textarea>
      </div>
      <div class="grid gap-3 mb-4" style="grid-template-columns:1fr 1fr auto;">
        <button class="btn btn-primary" onclick="encodeEntities()">Codificar →</button>
        <button class="btn btn-secondary" onclick="decodeEntities()">← Decodificar</button>
        <button class="btn btn-outline" onclick="copyOutput()">Copiar</button>
      </div>
      <div class="form-group mb-4">
        <label class="form-label">Resultado</label>
        <textarea id="he-output" class="form-control" rows="5" readonly style="font-family:var(--font-family-mono);font-size:13px;background:rgba(255,255,255,0.03);"></textarea>
      </div>
      <div class="grid gap-4" style="grid-template-columns:1fr 1fr;">
        <div class="glass-panel p-4">
          <h3 style="font-size:0.85rem;color:var(--color-text-muted);margin-bottom:8px;">ENTRADAS DE EJEMPLO</h3>
          <div id="he-samples" style="font-size:13px;"></div>
        </div>
        <div class="glass-panel p-4">
          <h3 style="font-size:0.85rem;color:var(--color-text-muted);margin-bottom:8px;">TABLA DE ENTIDADES COMUNES</h3>
          <div id="he-table" style="font-size:13px;max-height:200px;overflow:auto;"></div>
        </div>
      </div>
      <div class="glass-panel p-4 mt-4">
        <div class="flex justify-between items-center">
          <span id="he-count" style="font-size:13px;color:var(--color-text-muted);">Entidades encontradas: 0</span>
          <span id="he-char-count" style="font-size:13px;color:var(--color-text-muted);">Caracteres: 0</span>
        </div>
      </div>
    </div>`;

  window.encodeEntities = function () {
    const input = document.getElementById('he-input').value;
    const output = document.getElementById('he-output');
    let result = '';
    let entityCount = 0;

    for (let i = 0; i < input.length; i++) {
      const ch = input[i];
      if (ENTITY_MAP[ch] && ENTITY_MAP[ch] !== ch) {
        result += ENTITY_MAP[ch];
        entityCount++;
      } else {
        result += ch;
      }
    }

    output.value = result;
    document.getElementById('he-count').textContent = `Entidades generadas: ${entityCount}`;
  };

  window.decodeEntities = function () {
    const input = document.getElementById('he-input').value;
    const output = document.getElementById('he-output');
    let result = input;

    const sortedEntities = Object.keys(REVERSE_MAP).sort((a, b) => b.length - a.length);
    let decodeCount = 0;

    sortedEntities.forEach(entity => {
      const regex = new RegExp(entity.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
      const matches = result.match(regex);
      if (matches) {
        decodeCount += matches.length;
        result = result.replace(regex, REVERSE_MAP[entity]);
      }
    });

    result = result.replace(/&#x([0-9a-fA-F]+);/g, (match, hex) => {
      decodeCount++;
      return String.fromCharCode(parseInt(hex, 16));
    });
    result = result.replace(/&#(\d+);/g, (match, dec) => {
      decodeCount++;
      return String.fromCharCode(parseInt(dec, 10));
    });

    output.value = result;
    document.getElementById('he-count').textContent = `Entidades decodificadas: ${decodeCount}`;
  };

  window.copyOutput = async function () {
    const el = document.getElementById('he-output');
    if (el && el.value) await navigator.clipboard.writeText(el.value);
  };

  window.countEntities = function () {
    const input = document.getElementById('he-input').value;
    let count = 0;
    for (let i = 0; i < input.length; i++) {
      if (ENTITY_MAP[input[i]] && ENTITY_MAP[input[i]] !== input[i]) count++;
    }
    const entityRegex = /&(amp|lt|gt|quot|#39|#\d+|#x[0-9a-fA-F]+);/g;
    const matches = input.match(entityRegex);
    if (matches) count += matches.length;
    document.getElementById('he-count').textContent = `Entidades detectadas: ${count}`;
    document.getElementById('he-char-count').textContent = `Caracteres: ${input.length}`;
  };

  const samples = [
    { label: 'HTML básico', text: '<div class="container"><p>Hola &lt;mundo&gt;</p></div>' },
    { label: 'Script malicioso', text: '<script>alert("XSS")</script>' },
    { label: 'URLs y emails', text: 'https://ejemplo.com?a=1&amp;b=2 | user@ejemplo.com' },
    { label: 'Acentos y ñ', text: 'Café, niño, año, naïve, résumé' }
  ];

  document.getElementById('he-samples').innerHTML = samples.map(s =>
    `<div class="mb-2" style="cursor:pointer;padding:4px 8px;border-radius:6px;background:rgba(255,255,255,0.04);"
      onclick="document.getElementById('he-input').value='${s.text.replace(/'/g, "\\'")}'">
      <strong style="font-size:12px;">${s.label}</strong>
      <div style="font-size:11px;color:var(--color-text-muted);word-break:break-all;">${s.text.substring(0, 50)}${s.text.length > 50 ? '...' : ''}</div>
    </div>`
  ).join('');

  const commonEntities = [
    ['&amp;', '&', 'Ampersand'],
    ['&lt;', '<', 'Menor que'],
    ['&gt;', '>', 'Mayor que'],
    ['&quot;', '"', 'Comilla doble'],
    ['&#39;', "'", 'Comilla simple'],
    ['&nbsp;', ' ', 'Espacio no saltable'],
    ['&copy;', '©', 'Copyright'],
    ['&reg;', '®', 'Marca registrada'],
    ['&trade;', '™', 'Trademark'],
    ['&euro;', '€', 'Euro'],
    ['&pound;', '£', 'Libra esterlina'],
    ['&yen;', '¥', 'Yen'],
    ['&mdash;', '—', 'Guion largo'],
    ['&ndash;', '–', 'Guion corto'],
    ['&hellip;', '…', 'Puntos suspensivos']
  ];

  document.getElementById('he-table').innerHTML = `
    <table style="width:100%;border-collapse:collapse;font-size:12px;">
      <thead>
        <tr style="border-bottom:1px solid var(--color-border);">
          <th style="padding:4px 8px;text-align:left;color:var(--color-text-muted);">Entidad</th>
          <th style="padding:4px 8px;text-align:left;color:var(--color-text-muted);">Carácter</th>
          <th style="padding:4px 8px;text-align:left;color:var(--color-text-muted);">Descripción</th>
        </tr>
      </thead>
      <tbody>
        ${commonEntities.map(([ent, char, desc]) => `
          <tr style="border-bottom:1px solid var(--color-border);cursor:pointer;"
            onclick="document.getElementById('he-input').value='${ent.replace(/'/g, "\\'")}';encodeEntities();">
            <td style="padding:4px 8px;"><code>${ent}</code></td>
            <td style="padding:4px 8px;">${char}</td>
            <td style="padding:4px 8px;color:var(--color-text-muted);">${desc}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>`;

  countEntities();
  console.log('HTML Entity Encoder initialized');
}
