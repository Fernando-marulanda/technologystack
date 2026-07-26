/**
 * unicode-explorer.js
 * Explorador de caracteres Unicode con búsqueda y referencia.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Unicode Explorer</h1><p>Explora y busca caracteres Unicode con su código y nombre.</p></header>
    <div class="glass-panel p-6 max-w-3xl mx-auto">
      <div class="form-group mb-6">
        <label class="form-label">Ingresa texto o un punto de código (U+XXXX)</label>
        <input type="text" id="uni-input" class="form-control" placeholder="Ej: ¡Hola! 或 U+4E2D" oninput="uniExplore()">
      </div>
      <div id="uni-results" style="max-height:50vh;overflow-y:auto;"></div>
      <hr style="border-color:var(--color-border);margin:1.5rem 0;">
      <h3 class="mb-4">Tabla de Categorías Populares</h3>
      <div class="flex flex-wrap gap-2 mb-4">
        <button class="btn btn-sm btn-outline" onclick="uniShowRange('emoji')">Emojis</button>
        <button class="btn btn-sm btn-outline" onclick="uniShowRange('greek')">Griegos</button>
        <button class="btn btn-sm btn-outline" onclick="uniShowRange('math')">Matemáticos</button>
        <button class="btn btn-sm btn-outline" onclick="uniShowRange('arrows')">Flechas</button>
        <button class="btn btn-sm btn-outline" onclick="uniShowRange('cyrillic')">Cirílicos</button>
        <button class="btn btn-sm btn-outline" onclick="uniShowRange('chinese')">Chinos</button>
      </div>
      <div id="uni-range" style="max-height:30vh;overflow-y:auto;font-family:var(--font-family-mono);font-size:13px;"></div>
    </div>`;

  const CATEGORIES = {
    emoji: { start: 0x1F300, end: 0x1F9FF, label: 'Emojis' },
    greek: { start: 0x0370, end: 0x03FF, label: 'Griegos' },
    math: { start: 0x2200, end: 0x22FF, label: 'Matemáticos' },
    arrows: { start: 0x2190, end: 0x21FF, label: 'Flechas' },
    cyrillic: { start: 0x0400, end: 0x04FF, label: 'Cirílicos' },
    chinese: { start: 0x4E00, end: 0x9FFF, label: 'Chinos (CJK)' }
  };

  window.uniExplore = () => {
    const raw = document.getElementById('uni-input').value.trim();
    const container = document.getElementById('uni-results');
    if (!raw) { container.innerHTML = ''; return; }
    let chars = [];
    if (/^U\+[0-9A-Fa-f]{4,6}$/.test(raw)) {
      const cp = parseInt(raw.replace('U+', ''), 16);
      chars = [String.fromCodePoint(cp)];
    } else {
      chars = [...raw];
    }
    container.innerHTML = chars.map(ch => {
      const cp = ch.codePointAt(0);
      const hex = cp.toString(16).toUpperCase().padStart(4, '0');
      return `<div style="display:flex;align-items:center;gap:16px;padding:8px 12px;border-bottom:1px solid var(--color-border);">
        <span style="font-size:2rem;width:48px;text-align:center;">${ch}</span>
        <div>
          <div style="font-weight:600;">U+${hex}</div>
          <div style="color:var(--color-text-muted);font-size:13px;">Dec: ${cp} | Hex: 0x${hex} | Bin: 0b${cp.toString(2)}</div>
        </div>
      </div>`;
    }).join('');
  };

  window.uniShowRange = (cat) => {
    const c = CATEGORIES[cat];
    if (!c) return;
    let html = `<div style="margin-bottom:8px;font-weight:600;">${c.label} (U+${c.start.toString(16).toUpperCase()} - U+${c.end.toString(16).toUpperCase()})</div>`;
    html += '<div style="display:flex;flex-wrap:wrap;gap:4px;">';
    for (let i = c.start; i <= Math.min(c.end, c.start + 200); i++) {
      const ch = String.fromCodePoint(i);
      if (ch) html += `<span title="U+${i.toString(16).toUpperCase()}" style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;border:1px solid var(--color-border);border-radius:4px;cursor:pointer;font-size:18px;" onclick="document.getElementById('uni-input').value='U+${i.toString(16).toUpperCase()}';uniExplore();">${ch}</span>`;
    }
    html += '</div>';
    document.getElementById('uni-range').innerHTML = html;
  };
}
