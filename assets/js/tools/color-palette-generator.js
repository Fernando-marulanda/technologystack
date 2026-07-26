/**
 * color-palette-generator.js
 * Genera paletas de colores armoniosas para tus proyectos.
 */
export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Color Palette Generator</h1>
      <p>Genera paletas de colores armoniosas para tus proyectos.</p>
    </header>
    <div class="glass-panel p-6 max-w-3xl mx-auto">
      <div class="grid gap-4 sm:grid-cols-2 mb-6">
        <div class="form-group">
          <label class="form-label">Color base</label>
          <div class="flex gap-3 items-center">
            <input type="color" id="cpg-picker" value="#3B82F6" style="width:56px;height:42px;border:none;background:none;cursor:pointer;border-radius:8px;padding:0;">
            <input type="text" id="cpg-hex" class="form-control" value="#3B82F6" style="flex:1;font-family:var(--font-family-mono);">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Armonía</label>
          <select id="cpg-harmony" class="form-control form-control-sans">
            <option value="complementary">Complementario</option>
            <option value="analogous">Análogo</option>
            <option value="triadic">Triádico</option>
            <option value="split-complementary">Complementario dividido</option>
            <option value="tetradic">Tetrádico</option>
            <option value="monochromatic">Monocromático</option>
          </select>
        </div>
      </div>
      <button class="btn btn-primary w-full mb-6" id="cpg-generate">Generar Paleta</button>
      <div id="cpg-swatches" class="mb-6"></div>
      <div class="code-block-wrapper">
        <div class="code-block-header"><span class="code-block-desc">CSS Variables</span><button class="code-block-btn-copy" id="cpg-copy-css">Copiar</button></div>
        <pre class="code-block-pre"><code id="cpg-code" class="code-block-code"></code></pre>
      </div>
    </div>`;

  const picker = document.getElementById('cpg-picker');
  const hexInput = document.getElementById('cpg-hex');
  const harmonySelect = document.getElementById('cpg-harmony');
  const generateBtn = document.getElementById('cpg-generate');
  const swatchesContainer = document.getElementById('cpg-swatches');
  const codeEl = document.getElementById('cpg-code');
  const copyCssBtn = document.getElementById('cpg-copy-css');

  if (!picker || !generateBtn) return;

  function hexToRgb(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];
    return { r: parseInt(hex.slice(0,2),16), g: parseInt(hex.slice(2,4),16), b: parseInt(hex.slice(4,6),16) };
  }

  function rgbToHex(r, g, b) {
    return '#' + [r,g,b].map(v => Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('').toUpperCase();
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r,g,b), min = Math.min(r,g,b);
    let h, s, l = (max+min)/2;
    if (max === min) { h = s = 0; }
    else {
      const d = max - min;
      s = l > 0.5 ? d/(2-max-min) : d/(max+min);
      if (max === r) h = (g-b)/d+(g<b?6:0);
      else if (max === g) h = (b-r)/d+2;
      else h = (r-g)/d+4;
      h /= 6;
    }
    return { h: Math.round(h*360), s: Math.round(s*100), l: Math.round(l*100) };
  }

  function hslToRgb(h, s, l) {
    h /= 360; s /= 100; l /= 100;
    let r, g, b;
    if (s === 0) { r = g = b = l; }
    else {
      const hue2rgb = (p, q, t) => {
        if (t < 0) t += 1; if (t > 1) t -= 1;
        if (t < 1/6) return p + (q-p)*6*t;
        if (t < 1/2) return q;
        if (t < 2/3) return p + (q-p)*(2/3-t)*6;
        return p;
      };
      const q = l < 0.5 ? l*(1+s) : l+s-l*s;
      const p = 2*l - q;
      r = hue2rgb(p, q, h + 1/3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1/3);
    }
    return { r: Math.round(r*255), g: Math.round(g*255), b: Math.round(b*255) };
  }

  function generatePalette(hex, type) {
    const { r, g, b } = hexToRgb(hex);
    const hsl = rgbToHsl(r, g, b);
    const h = hsl.h, s = hsl.s, l = hsl.l;

    function makeColor(hue, sat, lig) {
      hue = ((hue % 360) + 360) % 360;
      sat = Math.max(5, Math.min(95, sat));
      lig = Math.max(10, Math.min(90, lig));
      const rgb = hslToRgb(hue, sat, lig);
      return {
        hex: rgbToHex(rgb.r, rgb.g, rgb.b),
        rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
        hsl: `hsl(${hue}, ${sat}%, ${lig}%)`,
      };
    }

    let colors = [];
    switch (type) {
      case 'complementary':
        colors = [
          makeColor(h, s, Math.min(85, l + 20)),
          makeColor(h, s, l),
          makeColor(h, s, Math.max(15, l - 20)),
          makeColor(h + 180, s, l),
          makeColor(h + 180, s, Math.max(15, l - 20)),
        ];
        break;
      case 'analogous':
        colors = [
          makeColor(h - 30, s, l),
          makeColor(h - 15, s, l),
          makeColor(h, s, l),
          makeColor(h + 15, s, l),
          makeColor(h + 30, s, l),
        ];
        break;
      case 'triadic':
        colors = [
          makeColor(h, s, l),
          makeColor(h, s, Math.max(15, l - 20)),
          makeColor(h + 120, s, l),
          makeColor(h + 240, s, l),
          makeColor(h + 240, s, Math.max(15, l - 20)),
        ];
        break;
      case 'split-complementary':
        colors = [
          makeColor(h, s, l),
          makeColor(h + 150, s, l),
          makeColor(h + 150, s, Math.max(15, l - 25)),
          makeColor(h + 210, s, l),
          makeColor(h + 210, s, Math.max(15, l - 25)),
        ];
        break;
      case 'tetradic':
        colors = [
          makeColor(h, s, l),
          makeColor(h + 90, s, l),
          makeColor(h + 180, s, l),
          makeColor(h + 270, s, l),
          makeColor((h + 45) % 360, Math.max(10, s - 20), Math.min(85, l + 10)),
        ];
        break;
      case 'monochromatic':
        colors = [
          makeColor(h, s, Math.min(90, l + 30)),
          makeColor(h, s, Math.min(85, l + 15)),
          makeColor(h, s, l),
          makeColor(h, s, Math.max(15, l - 15)),
          makeColor(h, s, Math.max(10, l - 30)),
        ];
        break;
    }
    return colors;
  }

  function renderPalette() {
    const hex = picker.value;
    const type = harmonySelect.value;
    const palette = generatePalette(hex, type);

    swatchesContainer.innerHTML = `
      <div class="grid gap-4" style="grid-template-columns:repeat(5,1fr);">
        ${palette.map((c, i) => `
          <div style="text-align:center;">
            <div class="cpg-swatch" data-hex="${c.hex}" style="height:80px;background:${c.hex};border-radius:12px;cursor:pointer;border:2px solid rgba(255,255,255,0.1);transition:transform 0.2s,box-shadow 0.2s;margin-bottom:8px;" title="Clic para copiar"></div>
            <div style="font-family:var(--font-family-mono);font-size:11px;font-weight:600;margin-bottom:2px;">${c.hex}</div>
            <div style="font-size:10px;color:var(--color-text-muted);">${c.rgb}</div>
            <div style="font-size:10px;color:var(--color-text-muted);">${c.hsl}</div>
          </div>
        `).join('')}
      </div>`;

    const cssVars = palette.map((c, i) => `  --color-${i + 1}: ${c.hex};`).join('\n');
    if (codeEl) codeEl.textContent = `:root {\n${cssVars}\n}`;

    document.querySelectorAll('.cpg-swatch').forEach(el => {
      el.addEventListener('click', () => {
        navigator.clipboard.writeText(el.dataset.hex);
        el.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.8)';
        el.style.transform = 'scale(1.05)';
        setTimeout(() => { el.style.boxShadow = ''; el.style.transform = ''; }, 500);
      });
      el.addEventListener('mouseenter', () => { el.style.transform = 'scale(1.05)'; });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  picker.addEventListener('input', (e) => {
    hexInput.value = e.target.value.toUpperCase();
    renderPalette();
  });

  hexInput.addEventListener('input', (e) => {
    let val = e.target.value.trim();
    if (!val.startsWith('#')) val = '#' + val;
    if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
      picker.value = val;
      renderPalette();
    }
  });

  generateBtn.addEventListener('click', renderPalette);

  if (copyCssBtn) copyCssBtn.addEventListener('click', () => {
    if (codeEl) navigator.clipboard.writeText(codeEl.textContent);
    copyCssBtn.textContent = '¡Copiado!';
    setTimeout(() => { copyCssBtn.textContent = 'Copiar'; }, 2000);
  });

  renderPalette();
  console.log('Color Palette Generator initialized');
}
