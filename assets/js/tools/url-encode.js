/** url-encode.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">URL Encode / Decode</h1><p>Codifica y decodifica URLs y componentes de URL.</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4"><label class="form-label">Texto</label>
        <textarea id="url-input" class="form-control" rows="4" placeholder="Texto a codificar o decodificar..."></textarea>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary flex-1" onclick="urlEncode()">Encode</button>
        <button class="btn btn-outline flex-1" onclick="urlDecode()">Decode</button>
      </div>
      <div class="form-group"><div class="flex justify-between items-center mb-2"><label class="form-label mb-0">Resultado</label><button class="btn btn-sm btn-secondary" onclick="copyUrlResult()">Copiar</button></div>
        <textarea id="url-output" class="form-control" rows="4" readonly style="font-family:var(--font-family-mono);font-size:13px;"></textarea>
      </div>
    </div>`;
  window.urlEncode = () => { try { document.getElementById('url-output').value = encodeURIComponent(document.getElementById('url-input').value); } catch(e) { document.getElementById('url-output').value = 'Error: ' + e.message; } };
  window.urlDecode = () => { try { document.getElementById('url-output').value = decodeURIComponent(document.getElementById('url-input').value); } catch(e) { document.getElementById('url-output').value = 'Error: URL inválida.'; } };
  window.copyUrlResult = async () => await navigator.clipboard.writeText(document.getElementById('url-output').value);
}
