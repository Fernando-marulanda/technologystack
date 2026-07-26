/** random-string.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Random String Generator</h1><p>Genera cadenas de texto aleatorias para tokens, claves y más.</p></header>
    <div class="glass-panel p-6 max-w-xl mx-auto">
      <div class="grid gap-4 sm:grid-cols-2 mb-4">
        <div class="form-group"><label class="form-label">Longitud</label><input id="rs-len" class="form-control form-control-sans" type="number" value="32" min="1" max="512"></div>
        <div class="form-group"><label class="form-label">Cantidad</label><input id="rs-count" class="form-control form-control-sans" type="number" value="5" min="1" max="100"></div>
      </div>
      <div class="form-group mb-6">
        <label class="form-label mb-2">Charset</label>
        <div class="flex flex-col gap-2">
          <label><input type="checkbox" id="rs-upper" checked style="accent-color:var(--color-primary);"> Mayúsculas (A-Z)</label>
          <label><input type="checkbox" id="rs-lower" checked style="accent-color:var(--color-primary);"> Minúsculas (a-z)</label>
          <label><input type="checkbox" id="rs-nums" checked style="accent-color:var(--color-primary);"> Números (0-9)</label>
          <label><input type="checkbox" id="rs-sym" style="accent-color:var(--color-primary);"> Símbolos</label>
        </div>
      </div>
      <button class="btn btn-primary w-full mb-4" onclick="genRandStr()">Generar</button>
      <textarea id="rs-output" class="form-control" rows="8" readonly style="font-family:var(--font-family-mono);font-size:13px;"></textarea>
    </div>`;
  window.genRandStr = () => {
    let charset = '';
    if(document.getElementById('rs-upper').checked) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if(document.getElementById('rs-lower').checked) charset += 'abcdefghijklmnopqrstuvwxyz';
    if(document.getElementById('rs-nums').checked) charset += '0123456789';
    if(document.getElementById('rs-sym').checked) charset += '!@#$%^&*';
    if(!charset) return;
    const len = parseInt(document.getElementById('rs-len').value)||32;
    const count = Math.min(parseInt(document.getElementById('rs-count').value)||5,100);
    const results = Array.from({length:count}, () => {
      const arr = new Uint32Array(len); crypto.getRandomValues(arr);
      return Array.from(arr, n => charset[n%charset.length]).join('');
    });
    document.getElementById('rs-output').value = results.join('\n');
  };
  window.genRandStr();
}
