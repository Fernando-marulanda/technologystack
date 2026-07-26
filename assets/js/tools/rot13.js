/** rot13.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">ROT13</h1><p>Cifrado simple de sustitución de caracteres (ROT13 y ROT47).</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4"><label class="form-label">Texto</label>
        <textarea id="rot-input" class="form-control" rows="5" placeholder="Ingresa el texto..." oninput="runRot13()"></textarea>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary flex-1" onclick="runRot13()">ROT13</button>
        <button class="btn btn-outline flex-1" onclick="runRot47()">ROT47</button>
      </div>
      <div class="form-group"><label class="form-label">Resultado</label>
        <textarea id="rot-output" class="form-control" rows="5" readonly style="font-family:var(--font-family-mono);"></textarea>
      </div>
    </div>`;
  window.runRot13 = () => { document.getElementById('rot-output').value = document.getElementById('rot-input').value.replace(/[a-zA-Z]/g, c => String.fromCharCode(c.charCodeAt(0) + (c.toLowerCase() < 'n' ? 13 : -13))); };
  window.runRot47 = () => { document.getElementById('rot-output').value = document.getElementById('rot-input').value.replace(/[!-~]/g, c => String.fromCharCode(33 + (c.charCodeAt(0) - 33 + 47) % 94)); };
}
