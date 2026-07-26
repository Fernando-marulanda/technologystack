/**
 * character-counter.js
 * Contador detallado de caracteres, palabras, líneas y más.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Character Counter</h1><p>Cuenta caracteres, palabras, líneas y más en tiempo real.</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-6">
        <label class="form-label">Texto de Entrada</label>
        <textarea id="cc-input" class="form-control" rows="8" placeholder="Escribe o pega tu texto aquí..." oninput="ccCount()"></textarea>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <div class="glass-panel p-4 text-center" style="background:rgba(59,130,246,0.1);">
          <div id="cc-chars" style="font-size:2rem;font-weight:700;color:var(--color-primary);">0</div>
          <div style="color:var(--color-text-muted);font-size:13px;">Caracteres</div>
        </div>
        <div class="glass-panel p-4 text-center" style="background:rgba(34,197,94,0.1);">
          <div id="cc-words" style="font-size:2rem;font-weight:700;color:var(--color-secondary);">0</div>
          <div style="color:var(--color-text-muted);font-size:13px;">Palabras</div>
        </div>
        <div class="glass-panel p-4 text-center" style="background:rgba(245,158,11,0.1);">
          <div id="cc-lines" style="font-size:2rem;font-weight:700;color:var(--color-warning);">0</div>
          <div style="color:var(--color-text-muted);font-size:13px;">Líneas</div>
        </div>
        <div class="glass-panel p-4 text-center" style="background:rgba(139,92,246,0.1);">
          <div id="cc-sentences" style="font-size:2rem;font-weight:700;color:#8B5CF6;">0</div>
          <div style="color:var(--color-text-muted);font-size:13px;">Oraciones</div>
        </div>
      </div>
      <div class="grid gap-4 sm:grid-cols-3">
        <div class="form-group">
          <label class="form-label">Sin Espacios</label>
          <input type="text" id="cc-nospaces" class="form-control" readonly style="font-family:var(--font-family-mono);">
        </div>
        <div class="form-group">
          <label class="form-label">Párrafos</label>
          <input type="text" id="cc-paragraphs" class="form-control" readonly style="font-family:var(--font-family-mono);">
        </div>
        <div class="form-group">
          <label class="form-label">Tiempo de Lectura</label>
          <input type="text" id="cc-readtime" class="form-control" readonly style="font-family:var(--font-family-mono);">
        </div>
      </div>
    </div>`;

  window.ccCount = () => {
    const text = document.getElementById('cc-input').value;
    document.getElementById('cc-chars').textContent = text.length;
    document.getElementById('cc-words').textContent = text.trim() ? text.trim().split(/\s+/).length : 0;
    document.getElementById('cc-lines').textContent = text ? text.split('\n').length : 0;
    document.getElementById('cc-sentences').textContent = text.trim() ? text.split(/[.!?]+/).filter(s => s.trim()).length : 0;
    document.getElementById('cc-nospaces').value = text.replace(/\s/g, '').length;
    document.getElementById('cc-paragraphs').value = text.trim() ? text.split(/\n\s*\n/).filter(p => p.trim()).length || 1 : 0;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const mins = Math.ceil(words / 200);
    document.getElementById('cc-readtime').value = mins < 1 ? '< 1 min' : mins + ' min';
  };
}
