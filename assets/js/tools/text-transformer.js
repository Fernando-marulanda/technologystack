/**
 * text-transformer.js
 * Transforma texto con múltiples operaciones útiles.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Text Transformer</h1><p>Transforma texto con múltiples operaciones útiles.</p></header>
    <div class="glass-panel p-6">
      <div class="form-group mb-4">
        <label class="form-label">Texto de Entrada</label>
        <textarea id="txt-input" class="form-control" rows="4" placeholder="Pega o escribe tu texto aquí..."></textarea>
      </div>
      <div class="flex gap-2 flex-wrap mb-4" id="txt-transforms">
        <button class="btn btn-sm btn-outline" data-transform="uppercase">UPPERCASE</button>
        <button class="btn btn-sm btn-outline" data-transform="lowercase">lowercase</button>
        <button class="btn btn-sm btn-outline" data-transform="titlecase">Title Case</button>
        <button class="btn btn-sm btn-outline" data-transform="sentence">Sentence case</button>
        <button class="btn btn-sm btn-outline" data-transform="snake">snake_case</button>
        <button class="btn btn-sm btn-outline" data-transform="kebab">kebab-case</button>
        <button class="btn btn-sm btn-outline" data-transform="camel">camelCase</button>
        <button class="btn btn-sm btn-outline" data-transform="pascal">PascalCase</button>
        <button class="btn btn-sm btn-outline" data-transform="reverse">Invertir</button>
        <button class="btn btn-sm btn-outline" data-transform="trim">Trim</button>
        <button class="btn btn-sm btn-outline" data-transform="dedup">Eliminar duplicadas</button>
        <button class="btn btn-sm btn-outline" data-transform="sort">Ordenar líneas</button>
        <button class="btn btn-sm btn-outline" data-transform="revlines">Invertir líneas</button>
      </div>
      <div class="form-group mb-4">
        <div class="flex justify-between items-center">
          <label class="form-label mb-0">Resultado</label>
          <button id="txt-copy" class="btn btn-sm btn-secondary">Copiar</button>
        </div>
        <textarea id="txt-output" class="form-control" rows="4" style="background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
      <p id="txt-info" class="text-sm" style="color:var(--color-text-muted);"></p>
    </div>`;

  const input = document.getElementById('txt-input');
  const output = document.getElementById('txt-output');
  const info = document.getElementById('txt-info');

  function toTitleCase(s) {
    return s.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  }

  function toSentenceCase(s) {
    return s.replace(/(^\s*|[.!?]\s+)([a-záéíóúñ])/g, (m, sep, c) => sep + c.toUpperCase());
  }

  function toSnake(s) {
    return s.trim().replace(/([A-Z])/g, '_$1').toLowerCase().replace(/[\s\-]+/g, '_').replace(/^_|_$/g, '').replace(/__+/g, '_');
  }

  function toKebab(s) {
    return s.trim().replace(/([A-Z])/g, '-$1').toLowerCase().replace(/[\s_]+/g, '-').replace(/^-|-$/g, '').replace(/--+/g, '-');
  }

  function toCamel(s) {
    const words = s.trim().replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ0-9]+/g, ' ').trim().split(/\s+/);
    if (words.length === 0) return '';
    return words[0].toLowerCase() + words.slice(1).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');
  }

  function toPascal(s) {
    const words = s.trim().replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ0-9]+/g, ' ').trim().split(/\s+/);
    return words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');
  }

  const transforms = {
    uppercase: (s) => s.toUpperCase(),
    lowercase: (s) => s.toLowerCase(),
    titlecase: toTitleCase,
    sentence: toSentenceCase,
    snake: toSnake,
    kebab: toKebab,
    camel: toCamel,
    pascal: toPascal,
    reverse: (s) => s.split('').reverse().join(''),
    trim: (s) => s.trim().replace(/[ \t]+/g, ' '),
    dedup: (s) => [...new Set(s.split('\n'))].join('\n'),
    sort: (s) => s.split('\n').sort((a, b) => a.localeCompare(b, 'es')).join('\n'),
    revlines: (s) => s.split('\n').reverse().join('\n'),
  };

  document.getElementById('txt-transforms').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-transform]');
    if (!btn) return;
    const raw = input.value;
    if (!raw) { output.value = ''; info.textContent = ''; return; }
    const fn = transforms[btn.dataset.transform];
    if (!fn) return;
    const result = fn(raw);
    output.value = result;
    const diff = result.length - raw.length;
    const diffStr = diff > 0 ? `+${diff}` : `${diff}`;
    info.textContent = `${raw.length} → ${result.length} caracteres (${diffStr})`;
  });

  document.getElementById('txt-copy').addEventListener('click', async () => {
    if (output.value) await navigator.clipboard.writeText(output.value);
  });

  console.log('Text Transformer initialized');
}
