/** number-base-converter.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient mb-2">Number Base Converter</h1>
      <p class="mb-0">Convierte números entre binario, octal, decimal y hexadecimal.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="form-group mb-4">
        <label class="form-label">Número de Entrada</label>
        <div class="flex gap-4 items-end">
          <input id="nb-input" type="text" class="form-control" placeholder="123" style="font-family:var(--font-family-mono);font-size:16px;flex:1;">
          <div>
            <label class="form-label">Base</label>
            <select id="nb-base" class="form-control">
              <option value="2">Binario (2)</option>
              <option value="8">Octal (8)</option>
              <option value="10" selected>Decimal (10)</option>
              <option value="16">Hexadecimal (16)</option>
            </select>
          </div>
        </div>
      </div>
      <div class="grid gap-4 lg:grid-cols-2" style="grid-template-columns: repeat(4, 1fr);">
        <div class="glass-panel p-4 text-center">
          <div class="form-label" style="margin-bottom:4px;">Binario (2)</div>
          <div id="nb-bin" style="font-family:var(--font-family-mono);font-size:20px;word-break:break-all;min-height:32px;color:#86EFAC;">-</div>
        </div>
        <div class="glass-panel p-4 text-center">
          <div class="form-label" style="margin-bottom:4px;">Octal (8)</div>
          <div id="nb-oct" style="font-family:var(--font-family-mono);font-size:20px;word-break:break-all;min-height:32px;color:#93C5FD;">-</div>
        </div>
        <div class="glass-panel p-4 text-center">
          <div class="form-label" style="margin-bottom:4px;">Decimal (10)</div>
          <div id="nb-dec" style="font-family:var(--font-family-mono);font-size:20px;word-break:break-all;min-height:32px;color:#FDE68A;">-</div>
        </div>
        <div class="glass-panel p-4 text-center">
          <div class="form-label" style="margin-bottom:4px;">Hexadecimal (16)</div>
          <div id="nb-hex" style="font-family:var(--font-family-mono);font-size:20px;word-break:break-all;min-height:32px;color:#FCA5A5;">-</div>
        </div>
      </div>
      <div id="nb-error" class="mt-4" style="color:#FCA5A5;display:none;"></div>
    </div>`;

  const input = document.getElementById('nb-input');
  const baseSelect = document.getElementById('nb-base');
  const binEl = document.getElementById('nb-bin');
  const octEl = document.getElementById('nb-oct');
  const decEl = document.getElementById('nb-dec');
  const hexEl = document.getElementById('nb-hex');
  const errorEl = document.getElementById('nb-error');

  function update() {
    const val = input.value.trim();
    const base = parseInt(baseSelect.value, 10);
    if (!val) {
      binEl.textContent = '-';
      octEl.textContent = '-';
      decEl.textContent = '-';
      hexEl.textContent = '-';
      errorEl.style.display = 'none';
      return;
    }

    let decimal;
    try {
      decimal = parseInt(val, base);
      if (isNaN(decimal) || decimal < 0 || !Number.isFinite(decimal)) throw new Error('Valor inválido');
    } catch (e) {
      errorEl.textContent = 'Error: número no válido para la base seleccionada.';
      errorEl.style.display = 'block';
      binEl.textContent = '-';
      octEl.textContent = '-';
      decEl.textContent = '-';
      hexEl.textContent = '-';
      return;
    }

    errorEl.style.display = 'none';
    binEl.textContent = decimal.toString(2);
    octEl.textContent = decimal.toString(8);
    decEl.textContent = decimal.toString(10);
    hexEl.textContent = decimal.toString(16).toUpperCase();
  }

  if (input) input.addEventListener('input', update);
  if (baseSelect) baseSelect.addEventListener('change', update);

  console.log('Number Base Converter initialized');
}
