/**
 * qr-code-generator.js
 * Genera códigos QR personalizados con colores y estilos.
 */
export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">QR Code Generator</h1>
      <p>Genera códigos QR personalizados con colores y estilos.</p>
    </header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">Texto o URL</label>
        <textarea id="qrcg-input" class="form-control" rows="3" placeholder="Escribe un texto o pega una URL...">https://technologystacks.netlify.app</textarea>
      </div>
      <div class="grid gap-4 sm:grid-cols-3 mb-4">
        <div class="form-group">
          <label class="form-label">Color frontal</label>
          <input type="color" id="qrcg-fg" value="#000000" style="width:100%;height:42px;border:none;background:none;cursor:pointer;border-radius:8px;padding:0;">
        </div>
        <div class="form-group">
          <label class="form-label">Color de fondo</label>
          <input type="color" id="qrcg-bg" value="#FFFFFF" style="width:100%;height:42px;border:none;background:none;cursor:pointer;border-radius:8px;padding:0;">
        </div>
        <div class="form-group">
          <label class="form-label">Tamaño (px)</label>
          <select id="qrcg-size" class="form-control form-control-sans">
            <option value="200">200×200</option>
            <option value="300" selected>300×300</option>
            <option value="400">400×400</option>
            <option value="500">500×500</option>
          </select>
        </div>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 mb-6">
        <div class="form-group">
          <label class="form-label">Corrección de errores</label>
          <select id="qrcg-ecl" class="form-control form-control-sans">
            <option value="L">L - Baja (7%)</option>
            <option value="M" selected>M - Media (15%)</option>
            <option value="Q">Q - Cuartil (25%)</option>
            <option value="H">H - Alta (30%)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Estilo del módulo</label>
          <select id="qrcg-style" class="form-control form-control-sans">
            <option value="square" selected>Cuadrado</option>
            <option value="rounded">Redondeado</option>
            <option value="dots">Puntos</option>
          </select>
        </div>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary" id="qrcg-generate">Generar QR</button>
        <button class="btn btn-secondary" id="qrcg-download">Descargar PNG</button>
        <button class="btn btn-outline" id="qrcg-copy">Copiar</button>
      </div>
      <div id="qrcg-container" class="text-center" style="min-height:200px;display:flex;align-items:center;justify-content:center;"></div>
    </div>`;

  const input = document.getElementById('qrcg-input');
  const fgColor = document.getElementById('qrcg-fg');
  const bgColor = document.getElementById('qrcg-bg');
  const sizeSelect = document.getElementById('qrcg-size');
  const eclSelect = document.getElementById('qrcg-ecl');
  const styleSelect = document.getElementById('qrcg-style');
  const generateBtn = document.getElementById('qrcg-generate');
  const downloadBtn = document.getElementById('qrcg-download');
  const copyBtn = document.getElementById('qrcg-copy');
  const container = document.getElementById('qrcg-container');

  if (!generateBtn || !container) return;

  const ECC_LEVELS = { L: 0, M: 1, Q: 2, H: 3 };

  const GF256 = (function() {
    const EXP = new Array(256);
    const LOG = new Array(256);
    let val = 1;
    for (let i = 0; i < 256; i++) {
      EXP[i] = val;
      LOG[val] = i;
      val <<= 1;
      if (val >= 256) val ^= 0x11D;
    }
    LOG[0] = undefined;
    return {
      exp: (a) => EXP[((a % 255) + 255) % 255],
      log: (a) => LOG[a],
      mul: (a, b) => {
        if (a === 0 || b === 0) return 0;
        return EXP[(LOG[a] + LOG[b]) % 255];
      },
    };
  })();

  function gfPolyMul(a, b) {
    const result = new Array(a.length + b.length - 1).fill(0);
    for (let i = 0; i < a.length; i++) {
      for (let j = 0; j < b.length; j++) {
        result[i + j] ^= GF256.mul(a[i], b[j]);
      }
    }
    return result;
  }

  function gfPolyMod(dividend, divisor) {
    const result = [...dividend];
    for (let i = 0; i <= result.length - divisor.length; i++) {
      if (result[i] !== 0) {
        const coeff = GF256.log(result[i]);
        for (let j = 0; j < divisor.length; j++) {
          result[i + j] ^= GF256.exp(coeff + GF256.log(divisor[j]));
        }
      }
    }
    return result.slice(dividend.length - divisor.length + 1);
  }

  function generatorPoly(nsym) {
    let g = [1];
    for (let i = 0; i < nsym; i++) {
      g = gfPolyMul(g, [1, GF256.exp(i)]);
    }
    return g;
  }

  function encodeData(text) {
    const data = new TextEncoder().encode(text);
    const len = data.length;
    let totalBits = len * 8 + 8;

    let version = 1;
    const capacities = [17,32,53,78,106,134,154,192,230,271,321,367,425,458,520,586,644,718,792,858,929,1003,1091,1171,1273,1367,1465,1528,1628,1732,1840,1952,2068,2188,2303,2431,2563,2699,2809,2953];
    while (version <= 40 && totalBits > capacities[version - 1] * 8) version++;

    if (version > 40) version = 40;
    const capacity = capacities[version - 1];
    const size = version * 4 + 17;

    const matrix = Array.from({ length: size }, () => Array(size).fill(null));
    const reserved = Array.from({ length: size }, () => Array(size).fill(false));

    function setModule(r, c, val) {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        matrix[r][c] = val;
        reserved[r][c] = true;
      }
    }

    function drawFinderPattern(row, col) {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = row + r, cc = col + c;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          const inOuter = r >= 0 && r <= 6 && (c === 0 || c === 6);
          const inInner = c >= 0 && c <= 6 && (r === 0 || r === 6);
          const inCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          setModule(rr, cc, inOuter || inInner || inCenter ? 1 : 0);
        }
      }
    }

    function drawAlignmentPattern(row, col) {
      for (let r = -2; r <= 2; r++) {
        for (let c = -2; c <= 2; c++) {
          const val = (Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0)) ? 1 : 0;
          setModule(row + r, col + c, val);
        }
      }
    }

    drawFinderPattern(0, 0);
    drawFinderPattern(0, size - 7);
    drawFinderPattern(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      setModule(6, i, i % 2 === 0 ? 1 : 0);
      setModule(i, 6, i % 2 === 0 ? 1 : 0);
    }

    if (version >= 2) {
      const positions = [6, size - 7];
      if (positions.length >= 2) {
        for (let i = 0; i < positions.length; i++) {
          for (let j = 0; j < positions.length; j++) {
            if (!reserved[positions[i]][positions[j]]) {
              drawAlignmentPattern(positions[i], positions[j]);
            }
          }
        }
      }
    }

    setModule(size - 8, 8, 1);

    for (let i = 0; i < 6; i++) {
      setModule(size - 1 - i, 8, 1);
    }
    for (let i = 0; i < 8; i++) {
      setModule(8, size - 1 - i, i < 7 ? 1 : 0);
      setModule(i, 8, i < 6 ? 1 : 0);
    }

    if (version >= 7) {
      for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 3; j++) {
          setModule(i, size - 11 + j, (i + j) % 2 === 0 ? 1 : 0);
          setModule(size - 11 + j, i, (i + j) % 2 === 0 ? 1 : 0);
        }
      }
    }

    const dataBits = [];
    dataBits.push(0b0100);
    if (len < 128) { dataBits.push(len >> 4); dataBits.push(len & 0xF); }
    else { dataBits.push(0b0001); dataBits.push((len >> 8) & 0xFF); dataBits.push(len & 0xFF); }

    for (const byte of data) {
      dataBits.push(byte >> 4);
      dataBits.push(byte & 0xF);
    }

    const totalCapacity = (size * size) - 31 - (version >= 2 ? 36 : 0) - (version >= 7 ? 72 : 0);
    const dataCodewords = Math.floor(totalCapacity / 8);
    const eccPerBlock = [7, 10, 15, 20, 26][ECC_LEVELS[eclSelect.value]] || 10;

    while (dataBits.length < dataCodewords * 4) {
      dataBits.push(dataBits.length % 8 === 0 ? 0b1110 : dataBits.length % 8 === 4 ? 0b0001 : 0);
    }

    const codewords = [];
    for (let i = 0; i < dataBits.length; i += 4) {
      let byte = 0;
      for (let j = 0; j < 4 && i + j < dataBits.length; j++) {
        byte = (byte << 4) | (dataBits[i + j] & 0xF);
      }
      codewords.push(byte);
    }

    while (codewords.length < dataCodewords) codewords.push(0);

    const ecCodewords = [];
    const gen = generatorPoly(eccPerBlock);
    for (let i = 0; i < codewords.length; i++) {
      const block = new Array(eccPerBlock + 1).fill(0);
      block[0] = codewords[i];
      const remainder = gfPolyMod(block, gen);
      for (let j = 0; j < eccPerBlock; j++) {
        ecCodewords.push(remainder[j]);
      }
    }

    const allBits = [];
    for (const byte of codewords) {
      for (let b = 7; b >= 0; b--) allBits.push((byte >> b) & 1);
    }
    for (const byte of ecCodewords) {
      for (let b = 7; b >= 0; b--) allBits.push((byte >> b) & 1);
    }

    let bitIdx = 0;
    for (let col = size - 1; col >= 0; col -= 2) {
      if (col === 6) col--;
      for (let row = 0; row < size; row++) {
        const actualRow = (Math.floor((size - 1 - col) / 2) % 2 === 0) ? size - 1 - row : row;
        for (let c = 0; c < 2; c++) {
          const actualCol = col - c;
          if (actualCol < 0 || actualCol >= size) continue;
          if (reserved[actualRow][actualCol]) continue;
          matrix[actualRow][actualCol] = bitIdx < allBits.length ? allBits[bitIdx] : 0;
          bitIdx++;
        }
      }
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!reserved[r][c]) {
          matrix[r][c] = (r + c) % 2 === 0 ? 1 : 0;
        }
      }
    }

    return { matrix, size };
  }

  function renderQR(dataUrl) {
    container.innerHTML = '';
    const img = document.createElement('img');
    img.src = dataUrl;
    img.style.maxWidth = '100%';
    img.style.borderRadius = '8px';
    img.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
    container.appendChild(img);
  }

  function generate() {
    const text = input.value.trim();
    if (!text) return;

    const { matrix, size } = encodeData(text);
    const canvasSize = parseInt(sizeSelect.value) || 300;
    const pixelSize = Math.floor(canvasSize / (size + 8));
    const padding = Math.floor((canvasSize - pixelSize * size) / 2);

    const canvas = document.createElement('canvas');
    canvas.width = canvasSize;
    canvas.height = canvasSize;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = bgColor.value;
    ctx.fillRect(0, 0, canvasSize, canvasSize);
    ctx.fillStyle = fgColor.value;

    const moduleStyle = styleSelect.value;
    const radius = moduleStyle === 'rounded' ? pixelSize * 0.3 : 0;
    const isCircle = moduleStyle === 'dots';

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (matrix[r][c]) {
          const x = padding + c * pixelSize;
          const y = padding + r * pixelSize;

          if (isCircle) {
            ctx.beginPath();
            ctx.arc(x + pixelSize / 2, y + pixelSize / 2, pixelSize / 2.2, 0, Math.PI * 2);
            ctx.fill();
          } else if (radius > 0) {
            ctx.beginPath();
            ctx.roundRect(x, y, pixelSize, pixelSize, radius);
            ctx.fill();
          } else {
            ctx.fillRect(x, y, pixelSize, pixelSize);
          }
        }
      }
    }

    const dataUrl = canvas.toDataURL('image/png');
    renderQR(dataUrl);
    return dataUrl;
  }

  generateBtn.addEventListener('click', generate);

  downloadBtn.addEventListener('click', () => {
    const canvas = container.querySelector('canvas') || (() => {
      const img = container.querySelector('img');
      if (!img) return null;
      const c = document.createElement('canvas');
      c.width = img.naturalWidth || parseInt(sizeSelect.value);
      c.height = img.naturalHeight || parseInt(sizeSelect.value);
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);
      return c;
    })();

    if (!canvas) return;
    const dataUrl = canvas instanceof HTMLCanvasElement ? canvas.toDataURL('image/png') : canvas.src;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = 'qrcode.png';
    a.click();
  });

  if (copyBtn) copyBtn.addEventListener('click', () => {
    const img = container.querySelector('img');
    if (!img) return;
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth || parseInt(sizeSelect.value);
    canvas.height = img.naturalHeight || parseInt(sizeSelect.value);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    canvas.toBlob(blob => {
      if (blob) {
        navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        copyBtn.textContent = '¡Copiado!';
        setTimeout(() => { copyBtn.textContent = 'Copiar'; }, 2000);
      }
    });
  });

  generate();
  console.log('QR Code Generator initialized');
}
