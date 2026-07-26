/** random-number.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Random Number Generator</h1><p>Genera números aleatorios con precisión criptográfica.</p></header>
    <div class="glass-panel p-6 max-w-xl mx-auto">
      <div class="grid gap-4 sm:grid-cols-2 mb-6">
        <div class="form-group"><label class="form-label">Mínimo</label><input id="rn-min" class="form-control form-control-sans" type="number" value="1"></div>
        <div class="form-group"><label class="form-label">Máximo</label><input id="rn-max" class="form-control form-control-sans" type="number" value="100"></div>
      </div>
      <div class="form-group mb-4"><label class="form-label">Cantidad de números</label><input id="rn-count" class="form-control form-control-sans" type="number" value="1" min="1" max="1000"></div>
      <button class="btn btn-primary w-full mb-6" onclick="genRandNums()">Generar</button>
      <div id="rn-output" class="glass-panel p-4" style="font-family:var(--font-family-mono);font-size:1.5rem;text-align:center;color:var(--color-primary);min-height:60px;"></div>
    </div>`;
  window.genRandNums = () => {
    const min = parseInt(document.getElementById('rn-min').value);
    const max = parseInt(document.getElementById('rn-max').value);
    const count = Math.min(parseInt(document.getElementById('rn-count').value)||1,1000);
    if(min>=max) { document.getElementById('rn-output').textContent='El mínimo debe ser menor que el máximo'; return; }
    const range = max - min + 1;
    const nums = Array.from({length:count}, ()=>{
      const arr = new Uint32Array(1); crypto.getRandomValues(arr);
      return (arr[0]%range)+min;
    });
    document.getElementById('rn-output').innerHTML = nums.length===1 ? `<span style="font-size:3rem;">${nums[0]}</span>` : nums.join(', ');
  };
  window.genRandNums();
}
