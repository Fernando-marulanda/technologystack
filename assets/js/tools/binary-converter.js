/**
 * binary-converter.js
 * Convertidor entre Decimal, Binario, Hexadecimal y Octal.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Binary Converter</h1><p>Convierte números entre Decimal, Binario, Hexadecimal y Octal.</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">Valor de Entrada</label>
        <input type="text" id="bin-input" class="form-control" placeholder="Ej: 255, 11111111, FF, 377" oninput="binConvert()">
      </div>
      <div class="grid gap-4 sm:grid-cols-2 mt-6">
        <div class="form-group">
          <label class="form-label">Decimal <button class="btn btn-sm btn-secondary" onclick="binCopy('bin-dec')" style="margin-left:8px;">Copiar</button></label>
          <input type="text" id="bin-dec" class="form-control" readonly style="font-family:var(--font-family-mono);">
        </div>
        <div class="form-group">
          <label class="form-label">Binario <button class="btn btn-sm btn-secondary" onclick="binCopy('bin-bin')" style="margin-left:8px;">Copiar</button></label>
          <input type="text" id="bin-bin" class="form-control" readonly style="font-family:var(--font-family-mono);">
        </div>
        <div class="form-group">
          <label class="form-label">Hexadecimal <button class="btn btn-sm btn-secondary" onclick="binCopy('bin-hex')" style="margin-left:8px;">Copiar</button></label>
          <input type="text" id="bin-hex" class="form-control" readonly style="font-family:var(--font-family-mono);">
        </div>
        <div class="form-group">
          <label class="form-label">Octal <button class="btn btn-sm btn-secondary" onclick="binCopy('bin-oct')" style="margin-left:8px;">Copiar</button></label>
          <input type="text" id="bin-oct" class="form-control" readonly style="font-family:var(--font-family-mono);">
        </div>
      </div>
    </div>`;

  window.binConvert = () => {
    const raw = document.getElementById('bin-input').value.trim();
    if (!raw) { ['bin-dec','bin-bin','bin-hex','bin-oct'].forEach(id => document.getElementById(id).value = ''); return; }
    let dec;
    const clean = raw.replace(/^0x/i, '').replace(/^0b/i, '').replace(/^0o/i, '');
    if (/^[01]+$/.test(clean) && raw.match(/^0b/i)) dec = parseInt(clean, 2);
    else if (/^[0-9a-f]+$/i.test(clean) && raw.match(/^0x/i)) dec = parseInt(clean, 16);
    else if (/^[0-7]+$/.test(clean) && raw.match(/^0o/i)) dec = parseInt(clean, 8);
    else if (/^[0-9]+$/.test(raw)) dec = parseInt(raw, 10);
    else if (/^[0-9a-f]+$/i.test(clean)) dec = parseInt(clean, 16);
    else dec = NaN;

    if (isNaN(dec)) return;
    document.getElementById('bin-dec').value = dec.toString(10);
    document.getElementById('bin-bin').value = '0b' + dec.toString(2);
    document.getElementById('bin-hex').value = '0x' + dec.toString(16).toUpperCase();
    document.getElementById('bin-oct').value = '0o' + dec.toString(8);
  };

  window.binCopy = async (id) => {
    const v = document.getElementById(id).value;
    if (v) await navigator.clipboard.writeText(v);
  };
}
