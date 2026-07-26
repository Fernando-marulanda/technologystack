/** hex-converter.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Hex / Binary / Octal Converter</h1><p>Convierte números entre Decimal, Hexadecimal, Binario y Octal.</p></header>
    <div class="glass-panel p-6 max-w-xl mx-auto">
      <div class="grid gap-4">
        <div class="form-group"><label class="form-label">Decimal</label><input id="c-dec" class="form-control form-control-sans" oninput="convertFrom('dec')" placeholder="10"></div>
        <div class="form-group"><label class="form-label">Hexadecimal</label><input id="c-hex" class="form-control form-control-sans" oninput="convertFrom('hex')" placeholder="0A" style="font-family:var(--font-family-mono);"></div>
        <div class="form-group"><label class="form-label">Binario</label><input id="c-bin" class="form-control form-control-sans" oninput="convertFrom('bin')" placeholder="00001010" style="font-family:var(--font-family-mono);"></div>
        <div class="form-group"><label class="form-label">Octal</label><input id="c-oct" class="form-control form-control-sans" oninput="convertFrom('oct')" placeholder="12" style="font-family:var(--font-family-mono);"></div>
      </div>
    </div>`;
  window.convertFrom = (base) => {
    const dec = document.getElementById('c-dec');
    const hex = document.getElementById('c-hex');
    const bin = document.getElementById('c-bin');
    const oct = document.getElementById('c-oct');
    let n;
    try {
      if(base==='dec') n = parseInt(dec.value, 10);
      if(base==='hex') n = parseInt(hex.value, 16);
      if(base==='bin') n = parseInt(bin.value, 2);
      if(base==='oct') n = parseInt(oct.value, 8);
      if(isNaN(n)) return;
      if(base!=='dec') dec.value = n;
      if(base!=='hex') hex.value = n.toString(16).toUpperCase();
      if(base!=='bin') bin.value = n.toString(2);
      if(base!=='oct') oct.value = n.toString(8);
    } catch(e) {}
  };
}
