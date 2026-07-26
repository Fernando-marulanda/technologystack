/** morse-code.js */
export function init() {
  const MAP = { 'A':'.-','B':'-...','C':'-.-.','D':'-..','E':'.','F':'..-.','G':'--.','H':'....','I':'..','J':'.---','K':'-.-','L':'.-..','M':'--','N':'-.','O':'---','P':'.--.','Q':'--.-','R':'.-.','S':'...','T':'-','U':'..-','V':'...-','W':'.--','X':'-..-','Y':'-.--','Z':'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.','.':".-.-.-",',':'--..--','?':'..--..','!':'-.-.--',' ':'/' };
  const REV = Object.fromEntries(Object.entries(MAP).map(([k,v])=>[v,k]));
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Morse Code</h1><p>Convierte texto a Código Morse y viceversa.</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4"><label class="form-label">Texto / Morse</label>
        <textarea id="morse-input" class="form-control" rows="4" placeholder="Escribe texto o código morse..."></textarea>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary flex-1" onclick="toMorse()">Texto → Morse</button>
        <button class="btn btn-outline flex-1" onclick="fromMorse()">Morse → Texto</button>
      </div>
      <div class="form-group"><label class="form-label">Resultado</label>
        <textarea id="morse-output" class="form-control" rows="4" readonly style="font-family:var(--font-family-mono);letter-spacing:2px;"></textarea>
      </div>
    </div>`;
  window.toMorse = () => { const t = document.getElementById('morse-input').value.toUpperCase(); document.getElementById('morse-output').value = t.split('').map(c => MAP[c] || c).join(' '); };
  window.fromMorse = () => { const t = document.getElementById('morse-input').value.trim(); document.getElementById('morse-output').value = t.split(' ').map(c => REV[c] || c).join(''); };
}
