/**
 * barcode-generator.js
 * Generador de códigos de barras Code128 usando canvas puro.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Barcode Generator</h1><p>Genera códigos de barras Code128 a partir de texto.</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">Texto / Número</label>
        <input type="text" id="bc-input" class="form-control" value="TECHSTACK-2024" placeholder="Escribe el contenido del código de barras...">
      </div>
      <div class="grid gap-4 sm:grid-cols-2 mb-6">
        <div class="form-group">
          <label class="form-label">Ancho de barra (px)</label>
          <input type="number" id="bc-width" class="form-control" value="2" min="1" max="5">
        </div>
        <div class="form-group">
          <label class="form-label">Altura (px)</label>
          <input type="number" id="bc-height" class="form-control" value="100" min="40" max="300">
        </div>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary" onclick="bcGenerate()">Generar</button>
        <button class="btn btn-secondary" onclick="bcDownload()">Descargar PNG</button>
      </div>
      <div id="bc-container" class="text-center" style="min-height:150px;display:flex;align-items:center;justify-content:center;"></div>
    </div>`;

  const CODE128 = (function() {
    const patterns = [
      '11011001100','11001101100','11001100110','10010011000','10010001100','10001001100','10011001000','10011000100','10001100100','11001001000',
      '11001000100','11000100100','10110011100','10011011100','10011001110','10111001100','10011101100','10011100110','11001110010','11001011100',
      '11001001110','11011100100','11001110100','11101101110','11101001100','11100101100','11100100110','11101100100','11100110100','11100110010',
      '11011011000','11011000110','11000110110','10100011000','10001011000','10001000110','10110001000','10001101000','10001100010','11010001000',
      '11000101000','11000100010','10110111000','10110001110','10001101110','10111011000','10111000110','10001110110','11101110110','11010001110',
      '11000101110','11011101000','11011100010','11011101110','11101011000','11101000110','11100010110','11101101000','11101100010','11100011010',
      '11101111010','11001000010','11110001010','10100110000','10100001100','10010110000','10010000110','10000101100','10000100110','10110010000',
      '10110000100','10011010000','10011000010','10000110100','10000110010','11000010010','11001010000','11110111010','11000010100','10001111010',
      '10100111100','10010111100','10010011110','10111100100','10011110100','10011110010','11110100100','11110010100','11110010010','11011011110',
      '11011110110','11110110110','10101111000','10100011110','10001011110','10111101000','10111100010','11110101000','11110100010','10111011110',
      '10111101110','11101011110','11110101110','11010000100','11010010000','11010011100','11000111010','11010111000','1100011101011','11101110110',
      '11011011110','11011000100','11011110010','1100011101011','11011101110','1100011101101'
    ];
    return { encode(text) {
      let codes = [];
      for (let i = 0; i < text.length; i++) {
        const code = text.charCodeAt(i) - 32;
        if (code >= 0 && code < 95) codes.push(code);
        else codes.push(0);
      }
      let sum = codes[0] + 104;
      for (let i = 1; i < codes.length; i++) sum += codes[i] * i;
      codes.push(sum % 103);
      codes.push(106);
      return codes.map(c => patterns[c]).join('');
    }};
  })();

  window.bcGenerate = () => {
    const text = document.getElementById('bc-input').value;
    if (!text) return;
    const barWidth = parseInt(document.getElementById('bc-width').value) || 2;
    const barHeight = parseInt(document.getElementById('bc-height').value) || 100;
    const bits = CODE128.encode(text);
    const container = document.getElementById('bc-container');
    const canvas = document.createElement('canvas');
    canvas.width = bits.length * barWidth + 40;
    canvas.height = barHeight + 40;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#000000';
    let x = 20;
    for (let i = 0; i < bits.length; i++) {
      if (bits[i] === '1') ctx.fillRect(x, 20, barWidth, barHeight);
      x += barWidth;
    }
    ctx.fillStyle = '#000000';
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(text, canvas.width / 2, barHeight + 35);
    container.innerHTML = '';
    container.appendChild(canvas);
  };

  window.bcDownload = () => {
    const canvas = document.querySelector('#bc-container canvas');
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'barcode.png';
    a.click();
  };

  bcGenerate();
}
