/**
 * color-lab.js
 * Color Lab: converter HEX/RGB/HSL/HSV/CMYK, paletas, contraste WCAG, gradientes.
 */

const PRESET_PALETTES = [
  { name: 'Sunset', colors: ['#FF6B6B','#FEC89A','#FFD93D','#6BCB77','#4D96FF'] },
  { name: 'Ocean', colors: ['#05668D','#028090','#00A896','#02C39A','#F0F3BD'] },
  { name: 'Neon', colors: ['#FF00FF','#00FFFF','#FFFF00','#FF0080','#80FF00'] },
  { name: 'Earth', colors: ['#8B4513','#D2691E','#CD853F','#DEB887','#F5DEB3'] },
  { name: 'Material', colors: ['#F44336','#2196F3','#4CAF50','#FF9800','#9C27B0'] },
  { name: 'Pastel', colors: ['#FFB3BA','#FFDFBA','#FFFFBA','#BAFFC9','#BAE1FF'] }
];

export function render(pg, container) {
  container.innerHTML = `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category || 'Design'}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="pg-color-lab">
      <div class="pg-color-main">
        <div class="pg-color-picker-row">
          <div class="pg-color-big-preview" id="pg-color-preview" style="background:#3B82F6;"></div>
          <div class="pg-color-inputs">
            <div class="pg-color-field">
              <label>HEX</label>
              <input type="text" id="pg-color-hex" class="pg-input" value="#3B82F6">
              <input type="color" id="pg-color-picker" value="#3B82F6" class="pg-color-native">
            </div>
            <div class="pg-color-field">
              <label>RGB</label>
              <div class="pg-color-rgb">
                <input type="number" id="pg-color-r" class="pg-input pg-input-sm" min="0" max="255" value="59">
                <input type="number" id="pg-color-g" class="pg-input pg-input-sm" min="0" max="255" value="130">
                <input type="number" id="pg-color-b" class="pg-input pg-input-sm" min="0" max="255" value="246">
              </div>
            </div>
            <div class="pg-color-field">
              <label>HSL</label>
              <div class="pg-color-rgb">
                <input type="number" id="pg-color-hsl-h" class="pg-input pg-input-sm" min="0" max="360" value="217">
                <input type="number" id="pg-color-hsl-s" class="pg-input pg-input-sm" min="0" max="100" value="91">
                <input type="number" id="pg-color-hsl-l" class="pg-input pg-input-sm" min="0" max="100" value="60">
              </div>
            </div>
            <div class="pg-color-field">
              <label>HSV</label>
              <div class="pg-color-rgb">
                <input type="number" id="pg-color-hsv-h" class="pg-input pg-input-sm" min="0" max="360" value="217">
                <input type="number" id="pg-color-hsv-s" class="pg-input pg-input-sm" min="0" max="100" value="76">
                <input type="number" id="pg-color-hsv-v" class="pg-input pg-input-sm" min="0" max="100" value="96">
              </div>
            </div>
            <div class="pg-color-field">
              <label>CMYK</label>
              <div class="pg-color-rgb">
                <input type="number" id="pg-color-cmyk-c" class="pg-input pg-input-sm" min="0" max="100" value="76">
                <input type="number" id="pg-color-cmyk-m" class="pg-input pg-input-sm" min="0" max="100" value="47">
                <input type="number" id="pg-color-cmyk-y" class="pg-input pg-input-sm" min="0" max="100" value="0">
                <input type="number" id="pg-color-cmyk-k" class="pg-input pg-input-sm" min="0" max="100" value="4">
              </div>
            </div>
            <button class="btn btn-outline btn-sm" id="pg-color-copy-all">Copiar todos los formatos</button>
          </div>
        </div>

        <div class="pg-color-section">
          <h4>Generador de Paleta</h4>
          <div class="flex gap-2 mb-3">
            <button class="btn btn-outline btn-sm pg-palette-type active" data-type="complementary">Complementario</button>
            <button class="btn btn-outline btn-sm pg-palette-type" data-type="analogous">Analogo</button>
            <button class="btn btn-outline btn-sm pg-palette-type" data-type="triadic">Triadico</button>
            <button class="btn btn-outline btn-sm pg-palette-type" data-type="split">Split-Complementario</button>
            <button class="btn btn-outline btn-sm pg-palette-type" data-type="tetradic">Tetradico</button>
          </div>
          <div class="pg-palette-preview" id="pg-palette-preview"></div>
          <button class="btn btn-outline btn-sm" id="pg-palette-copy" style="margin-top:8px;">Copiar paleta</button>
        </div>

        <div class="pg-color-section">
          <h4>Contraste WCAG</h4>
          <div class="pg-wcag-row">
            <div class="pg-wcag-pair">
              <label>Texto</label>
              <input type="color" id="pg-wcag-fg" value="#FFFFFF" class="pg-color-native">
              <span id="pg-wcag-fg-hex">#FFFFFF</span>
            </div>
            <div class="pg-wcag-pair">
              <label>Fondo</label>
              <input type="color" id="pg-wcag-bg" value="#3B82F6" class="pg-color-native">
              <span id="pg-wcag-bg-hex">#3B82F6</span>
            </div>
          </div>
          <div class="pg-wcag-results" id="pg-wcag-results"></div>
          <div class="pg-wcag-preview" id="pg-wcag-preview">
            <p>Ejemplo de texto con contraste verificado</p>
          </div>
        </div>

        <div class="pg-color-section">
          <h4>Paletas predefinidas</h4>
          <div class="pg-preset-palettes">
            ${PRESET_PALETTES.map(p => `
              <div class="pg-preset-palette">
                <span class="pg-preset-name">${p.name}</span>
                <div class="pg-preset-colors">
                  ${p.colors.map(c => `<div class="pg-preset-swatch" style="background:${c}" data-color="${c}" title="${c}"></div>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="pg-color-section">
          <h4>Generador de Gradiente</h4>
          <div class="pg-gradient-row">
            <input type="color" id="pg-grad-c1" value="#3B82F6" class="pg-color-native">
            <input type="color" id="pg-grad-c2" value="#8B5CF6" class="pg-color-native">
            <input type="range" id="pg-grad-angle" min="0" max="360" value="90" class="pg-range">
            <span id="pg-grad-angle-v">90deg</span>
          </div>
          <div class="pg-gradient-preview" id="pg-gradient-preview"></div>
          <pre class="playground-code-block" id="pg-gradient-css"></pre>
          <button class="btn btn-outline btn-sm" id="pg-grad-copy" style="margin-top:8px;">Copiar CSS</button>
        </div>
      </div>
    </div>
  `;

  const $ = id => document.getElementById(id);
  const hexInput = $('pg-color-hex');
  const picker = $('pg-color-picker');
  const preview = $('pg-color-preview');
  const rInput = $('pg-color-r'), gInput = $('pg-color-g'), bInput = $('pg-color-b');
  const hslH = $('pg-color-hsl-h'), hslS = $('pg-color-hsl-s'), hslL = $('pg-color-hsl-l');
  const hsvH = $('pg-color-hsv-h'), hsvS = $('pg-color-hsv-s'), hsvV = $('pg-color-hsv-v');
  const cmykC = $('pg-color-cmyk-c'), cmykM = $('pg-color-cmyk-m'), cmykY = $('pg-color-cmyk-y'), cmykK = $('pg-color-cmyk-k');

  function hexToRgb(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    return { r: parseInt(hex.slice(0,2),16), g: parseInt(hex.slice(2,4),16), b: parseInt(hex.slice(4,6),16) };
  }

  function rgbToHex(r, g, b) { return '#' + [r,g,b].map(c => Math.max(0, Math.min(255, Math.round(c))).toString(16).padStart(2,'0')).join(''); }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r,g,b), min = Math.min(r,g,b);
    let h, s, l = (max + min) / 2;
    if (max === min) { h = s = 0; } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function hslToRgb(h, s, l) {
    h /= 360; s /= 100; l /= 100;
    let r, g, b;
    if (s === 0) { r = g = b = l; } else {
      const hue2rgb = (p, q, t) => { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1/6) return p + (q - p) * 6 * t; if (t < 1/2) return q; if (t < 2/3) return p + (q - p) * (2/3 - t) * 6; return p; };
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1/3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1/3);
    }
    return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
  }

  function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r,g,b), min = Math.min(r,g,b);
    const d = max - min;
    let h, s = max === 0 ? 0 : d / max, v = max;
    if (max === min) { h = 0; } else {
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), v: Math.round(v * 100) };
  }

  function rgbToCmyk(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const k = 1 - Math.max(r, g, b);
    if (k === 1) return { c: 0, m: 0, y: 0, k: 100 };
    return {
      c: Math.round((1 - r - k) / (1 - k) * 100),
      m: Math.round((1 - g - k) / (1 - k) * 100),
      y: Math.round((1 - b - k) / (1 - k) * 100),
      k: Math.round(k * 100)
    };
  }

  function updateAll(source) {
    let r, g, b;
    if (source === 'hex' || source === 'picker') {
      const hex = (source === 'picker' ? picker.value : hexInput.value).replace('#', '');
      if (hex.length !== 6 && hex.length !== 3) return;
      ({ r, g, b } = hexToRgb(hex));
      hexInput.value = '#' + hex;
      picker.value = '#' + hex;
    } else if (source === 'rgb') {
      r = parseInt(rInput.value) || 0; g = parseInt(gInput.value) || 0; b = parseInt(bInput.value) || 0;
    } else {
      const h = parseInt(hslH.value) || 0, s = parseInt(hslS.value) || 0, l = parseInt(hslL.value) || 0;
      ({ r, g, b } = hslToRgb(h, s, l));
    }

    const hex = rgbToHex(r, g, b);
    const hsl = rgbToHsl(r, g, b);
    const hsv = rgbToHsv(r, g, b);
    const cmyk = rgbToCmyk(r, g, b);

    if (source !== 'hex' && source !== 'picker') { hexInput.value = hex; picker.value = hex; }
    if (source !== 'rgb') { rInput.value = r; gInput.value = g; bInput.value = b; }
    if (source !== 'hsl') { hslH.value = hsl.h; hslS.value = hsl.s; hslL.value = hsl.l; }
    hsvH.value = hsv.h; hsvS.value = hsv.s; hsvV.value = hsv.v;
    cmykC.value = cmyk.c; cmykM.value = cmyk.m; cmykY.value = cmyk.y; cmykK.value = cmyk.k;

    preview.style.background = hex;
    updatePalette(hsl.h, hsl.s, hsl.l);
    updateGradient();
  }

  let currentPaletteType = 'complementary';

  function updatePalette(h, s, l) {
    const palette = { complementary: [h, (h + 180) % 360], analogous: [(h - 30 + 360) % 360, h, (h + 30) % 360], triadic: [h, (h + 120) % 360, (h + 240) % 360], split: [h, (h + 150) % 360, (h + 210) % 360], tetradic: [h, (h + 90) % 360, (h + 180) % 360, (h + 270) % 360] };
    const hues = palette[currentPaletteType] || palette.complementary;
    const colors = hues.map(hue => {
      const rgb = hslToRgb(hue, s, l);
      return rgbToHex(rgb.r, rgb.g, rgb.b);
    });
    $('pg-palette-preview').innerHTML = colors.map(c => `<div class="pg-palette-swatch" style="background:${c};flex:1;height:60px;border-radius:8px;cursor:pointer;" data-color="${c}" title="${c}"><span class="pg-palette-swatch-label">${c}</span></div>`).join('');
    $('pg-palette-preview').querySelectorAll('.pg-palette-swatch').forEach(sw => {
      sw.addEventListener('click', () => { navigator.clipboard.writeText(sw.dataset.color); if (window.showToast) window.showToast('Color copiado: ' + sw.dataset.color, 'success'); });
    });
  }

  document.querySelectorAll('.pg-palette-type').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pg-palette-type').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentPaletteType = btn.dataset.type;
      updateAll('hsl');
    });
  });

  hexInput.addEventListener('input', () => updateAll('hex'));
  picker.addEventListener('input', () => updateAll('picker'));
  [rInput, gInput, bInput].forEach(el => el.addEventListener('input', () => updateAll('rgb')));
  [hslH, hslS, hslL].forEach(el => el.addEventListener('input', () => updateAll('hsl')));

  $('pg-color-copy-all').addEventListener('click', async () => {
    const text = `HEX: ${hexInput.value}\nRGB: rgb(${rInput.value}, ${gInput.value}, ${bInput.value})\nHSL: hsl(${hslH.value}, ${hslS.value}%, ${hslL.value}%)\nHSV: hsv(${hsvH.value}, ${hsvS.value}%, ${hsvV.value}%)\nCMYK: cmyk(${cmykC.value}%, ${cmykM.value}%, ${cmykY.value}%, ${cmykK.value}%)`;
    try { await navigator.clipboard.writeText(text); if (window.showToast) window.showToast('Todos los formatos copiados', 'success'); } catch {}
  });

  document.querySelectorAll('.pg-preset-swatch').forEach(sw => {
    sw.addEventListener('click', () => {
      hexInput.value = sw.dataset.color;
      picker.value = sw.dataset.color;
      updateAll('hex');
    });
  });

  $('pg-palette-copy').addEventListener('click', async () => {
    const colors = [...$('pg-palette-preview').querySelectorAll('.pg-palette-swatch')].map(s => s.dataset.color);
    try { await navigator.clipboard.writeText(colors.join('\n')); if (window.showToast) window.showToast('Paleta copiada', 'success'); } catch {}
  });

  function updateWcag() {
    const fg = $('pg-wcag-fg').value;
    const bg = $('pg-wcag-bg').value;
    $('pg-wcag-fg-hex').textContent = fg;
    $('pg-wcag-bg-hex').textContent = bg;
    const fgRgb = hexToRgb(fg);
    const bgRgb = hexToRgb(bg);
    const luma1 = getLuminance(fgRgb.r, fgRgb.g, fgRgb.b);
    const luma2 = getLuminance(bgRgb.r, bgRgb.g, bgRgb.b);
    const ratio = (Math.max(luma1, luma2) + 0.05) / (Math.min(luma1, luma2) + 0.05);
    const aaLarge = ratio >= 3;
    const aa = ratio >= 4.5;
    const aaa = ratio >= 7;
    const aaaLarge = ratio >= 4.5;
    $('pg-wcag-results').innerHTML = `
      <div class="pg-wcag-ratio">Ratio: <strong>${ratio.toFixed(2)}:1</strong></div>
      <div class="pg-wcag-badges">
        <span class="badge ${aa ? 'pg-wcag-pass' : 'pg-wcag-fail'}">AA Normal: ${aa ? 'PASS' : 'FAIL'}</span>
        <span class="badge ${aaLarge ? 'pg-wcag-pass' : 'pg-wcag-fail'}">AA Grande: ${aaLarge ? 'PASS' : 'FAIL'}</span>
        <span class="badge ${aaa ? 'pg-wcag-pass' : 'pg-wcag-fail'}">AAA Normal: ${aaa ? 'PASS' : 'FAIL'}</span>
        <span class="badge ${aaaLarge ? 'pg-wcag-pass' : 'pg-wcag-fail'}">AAA Grande: ${aaaLarge ? 'PASS' : 'FAIL'}</span>
      </div>
    `;
    $('pg-wcag-preview').style.background = bg;
    $('pg-wcag-preview').style.color = fg;
  }

  function getLuminance(r, g, b) {
    const [rs, gs, bs] = [r, g, b].map(c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  }

  $('pg-wcag-fg').addEventListener('input', updateWcag);
  $('pg-wcag-bg').addEventListener('input', updateWcag);

  function updateGradient() {
    const c1 = $('pg-grad-c1').value;
    const c2 = $('pg-grad-c2').value;
    const angle = $('pg-grad-angle').value;
    $('pg-grad-angle-v').textContent = angle + 'deg';
    const css = `background: linear-gradient(${angle}deg, ${c1}, ${c2});`;
    $('pg-gradient-preview').style.background = `linear-gradient(${angle}deg, ${c1}, ${c2})`;
    $('pg-gradient-css').textContent = css;
  }

  $('pg-grad-c1').addEventListener('input', updateGradient);
  $('pg-grad-c2').addEventListener('input', updateGradient);
  $('pg-grad-angle').addEventListener('input', updateGradient);

  $('pg-grad-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('pg-gradient-css').textContent); if (window.showToast) window.showToast('Gradiente copiado', 'success'); } catch {}
  });

  updateWcag();
  updateAll('hex');
}
