/**
 * html-preview.js
 * Vista previa en tiempo real de código HTML en un iframe sandboxed.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">HTML Preview</h1><p>Vista previa en tiempo real de código HTML de forma segura.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:70vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">HTML de Entrada</label>
          <div class="flex gap-2">
            <button class="btn btn-sm btn-outline" onclick="document.getElementById('html-prev-input').value='';document.getElementById('html-prev-frame').srcdoc='';">Limpiar</button>
            <button class="btn btn-sm btn-secondary" onclick="htmlPrevCopy()">Copiar</button>
          </div>
        </div>
        <textarea id="html-prev-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" placeholder="Escribe o pega HTML aquí..." oninput="htmlPrevRender()"></textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <label class="form-label mb-2">Vista Previa</label>
        <iframe id="html-prev-frame" sandbox="allow-same-origin" class="flex-1" style="border:1px solid var(--color-border);border-radius:var(--radius-md);background:#fff;width:100%;"></iframe>
      </div>
    </div>`;

  window.htmlPrevRender = () => {
    const code = document.getElementById('html-prev-input').value;
    document.getElementById('html-prev-frame').srcdoc = code;
  };

  window.htmlPrevCopy = async () => {
    const v = document.getElementById('html-prev-input').value;
    if (v) await navigator.clipboard.writeText(v);
  };
}
