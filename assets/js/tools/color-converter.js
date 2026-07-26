/**
 * color-converter.js
 * Convierte entre HEX, RGB, HSL y más formatos de color.
 */

export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Color Converter</h1>
      <p>Convierte entre HEX, RGB, HSL y más formatos de color.</p>
    </header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div style="text-align:center;margin-bottom:24px;">
        <input type="color" id="cc-picker" value="#3B82F6" style="width:120px;height:120px;border:none;background:none;cursor:pointer;border-radius:50%;">
      </div>
      <div id="cc-swatch" style="height:60px;border-radius:12px;margin-bottom:24px;transition:background 0.3s;"></div>
      <div class="grid gap-4 sm:grid-cols-2 mb-4">
        <div class="form-group">
          <label class="form-label">HEX</label>
          <div class="flex"><input type="text" id="cc-hex" class="form-control form-control-sans" value="#3B82F6"><button class="btn btn-sm btn-outline cc-copy" data-target="cc-hex">Copiar</button></div>
        </div>
        <div class="form-group">
          <label class="form-label">RGB</label>
          <div class="flex"><input type="text" id="cc-rgb" class="form-control form-control-sans" readonly><button class="btn btn-sm btn-outline cc-copy" data-target="cc-rgb">Copiar</button></div>
        </div>
        <div class="form-group">
          <label class="form-label">HSL</label>
          <div class="flex"><input type="text" id="cc-hsl" class="form-control form-control-sans" readonly><button class="btn btn-sm btn-outline cc-copy" data-target="cc-hsl">Copiar</button></div>
        </div>
        <div class="form-group">
          <label class="form-label">HSV</label>
          <div class="flex"><input type="text" id="cc-hsv" class="form-control form-control-sans" readonly><button class="btn btn-sm btn-outline cc-copy" data-target="cc-hsv">Copiar</button></div>
        </div>
        <div class="form-group">
          <label class="form-label">CMYK</label>
          <div class="flex"><input type="text" id="cc-cmyk" class="form-control form-control-sans" readonly><button class="btn btn-sm btn-outline cc-copy" data-target="cc-cmyk">Copiar</button></div>
        </div>
        <div class="form-group">
          <label class="form-label">Nombre CSS</label>
          <div class="flex"><input type="text" id="cc-name" class="form-control form-control-sans" readonly><button class="btn btn-sm btn-outline cc-copy" data-target="cc-name">Copiar</button></div>
        </div>
      </div>
      <div class="code-block-wrapper">
        <div class="code-block-header"><span class="code-block-desc">CSS</span><button class="code-block-btn-copy" id="cc-copy-css">Copiar</button></div>
        <pre class="code-block-pre"><code id="cc-code" class="code-block-code"></code></pre>
      </div>
    </div>`;

  const picker = document.getElementById('cc-picker');
  const hexInput = document.getElementById('cc-hex');
  const swatch = document.getElementById('cc-swatch');
  const codeEl = document.getElementById('cc-code');
  const copyCssBtn = document.getElementById('cc-copy-css');

  if (!picker) return;

  const CSS_NAMES = {
    '#000000':'black','#FFFFFF':'white','#FF0000':'red','#00FF00':'lime','#0000FF':'blue',
    '#FFFF00':'yellow','#FF00FF':'magenta','#00FFFF':'cyan','#808080':'gray',
    '#C0C0C0':'silver','#800000':'maroon','#808000':'olive','#008000':'green',
    '#800080':'purple','#008080':'teal','#000080':'navy','#FFA500':'orange',
    '#FFC0CB':'pink','#A52A2A':'brown','#DDA0DD':'plum','#FFD700':'gold'
  };

  function hexToRgb(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];
    return { r: parseInt(hex.slice(0,2),16), g: parseInt(hex.slice(2,4),16), b: parseInt(hex.slice(4,6),16) };
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r,g,b), min = Math.min(r,g,b);
    let h, s, l = (max+min)/2;
    if (max === min) { h = s = 0; }
    else {
      const d = max - min;
      s = l > 0.5 ? d/(2-max-min) : d/(max+min);
      h = max === r ? (g-b)/d+(g<b?6:0) : max === g ? (b-r)/d+2 : (r-g)/d+4;
      h /= 6;
    }
    return { h: Math.round(h*360), s: Math.round(s*100), l: Math.round(l*100) };
  }

  function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r,g,b), min = Math.min(r,g,b);
    const d = max - min;
    let h, s = max === 0 ? 0 : d/max, v = max;
    if (max === min) { h = 0; }
    else {
      h = max === r ? (g-b)/d+(g<b?6:0) : max === g ? (b-r)/d+2 : (r-g)/d+4;
      h /= 6;
    }
    return { h: Math.round(h*360), s: Math.round(s*100), v: Math.round(v*100) };
  }

  function rgbToCmyk(r, g, b) {
    if (r === 0 && g === 0 && b === 0) return { c: 0, m: 0, y: 0, k: 100 };
    const c = 1 - r/255, m = 1 - g/255, y = 1 - b/255;
    const k = Math.min(c, m, y);
    return {
      c: Math.round(((c-k)/(1-k))*100),
      m: Math.round(((m-k)/(1-k))*100),
      y: Math.round(((y-k)/(1-k))*100),
      k: Math.round(k*100)
    };
  }

  function findClosestName(hex) {
    const { r, g, b } = hexToRgb(hex);
    let closest = '', minDist = Infinity;
    for (const [h, name] of Object.entries(CSS_NAMES)) {
      const c = hexToRgb(h);
      const dist = Math.sqrt((r-c.r)**2 + (g-c.g)**2 + (b-c.b)**2);
      if (dist < minDist) { minDist = dist; closest = name; }
    }
    return minDist < 30 ? closest : '';
  }

  function update(hex) {
    const { r, g, b } = hexToRgb(hex);
    const hsl = rgbToHsl(r, g, b);
    const hsv = rgbToHsv(r, g, b);
    const cmyk = rgbToCmyk(r, g, b);
    const name = findClosestName(hex);

    if (swatch) swatch.style.backgroundColor = hex;
    if (hexInput) hexInput.value = hex.toUpperCase();
    document.getElementById('cc-rgb').value = `rgb(${r}, ${g}, ${b})`;
    document.getElementById('cc-hsl').value = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
    document.getElementById('cc-hsv').value = `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`;
    document.getElementById('cc-cmyk').value = `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`;
    document.getElementById('cc-name').value = name || '—';
    if (codeEl) codeEl.textContent = `color: ${hex};`;
  }

  picker.addEventListener('input', (e) => update(e.target.value));
  if (hexInput) {
    hexInput.addEventListener('input', (e) => {
      let val = e.target.value.trim();
      if (!val.startsWith('#')) val = '#' + val;
      if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
        picker.value = val;
        update(val);
      }
    });
  }

  document.querySelectorAll('.cc-copy').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (target) {
        navigator.clipboard.writeText(target.value);
        btn.textContent = '¡Copiado!';
        setTimeout(() => btn.textContent = 'Copiar', 2000);
      }
    });
  });

  if (copyCssBtn) copyCssBtn.addEventListener('click', () => {
    if (codeEl) navigator.clipboard.writeText(codeEl.textContent);
    copyCssBtn.textContent = '¡Copiado!';
    setTimeout(() => copyCssBtn.textContent = 'Copiar', 2000);
  });

  update('#3B82F6');
  console.log('Color Converter initialized');
}
