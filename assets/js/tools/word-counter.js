/** word-counter.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Word & Character Counter</h1><p>Analiza texto con estadísticas detalladas en tiempo real.</p></header>
    <div class="glass-panel p-6">
      <textarea id="wc-input" class="form-control mb-6" rows="10" oninput="updateStats()" placeholder="Pega o escribe tu texto aquí..."></textarea>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div class="glass-panel p-4 text-center"><div id="st-words" class="text-gradient" style="font-size:2.5rem;font-weight:bold;">0</div><div class="text-muted" style="font-size:12px;text-transform:uppercase;">Palabras</div></div>
        <div class="glass-panel p-4 text-center"><div id="st-chars" class="text-gradient" style="font-size:2.5rem;font-weight:bold;">0</div><div class="text-muted" style="font-size:12px;text-transform:uppercase;">Caracteres</div></div>
        <div class="glass-panel p-4 text-center"><div id="st-lines" class="text-gradient" style="font-size:2.5rem;font-weight:bold;">0</div><div class="text-muted" style="font-size:12px;text-transform:uppercase;">Líneas</div></div>
        <div class="glass-panel p-4 text-center"><div id="st-read" class="text-gradient" style="font-size:2.5rem;font-weight:bold;">0s</div><div class="text-muted" style="font-size:12px;text-transform:uppercase;">Tiempo lectura</div></div>
      </div>
    </div>`;
  window.updateStats = () => {
    const t = document.getElementById('wc-input').value;
    const words = t.trim() ? t.trim().split(/\s+/).length : 0;
    document.getElementById('st-words').textContent = words;
    document.getElementById('st-chars').textContent = t.length;
    document.getElementById('st-lines').textContent = t ? t.split('\n').length : 0;
    const secs = Math.ceil(words / 200 * 60);
    document.getElementById('st-read').textContent = secs >= 60 ? `${Math.ceil(secs/60)}m` : `${secs}s`;
  };
}
