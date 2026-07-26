/** regex-tester.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Regex Tester</h1><p>Prueba expresiones regulares en tiempo real.</p></header>
    <div class="glass-panel p-6">
      <div class="grid gap-4 lg:grid-cols-2 mb-4">
        <div class="form-group"><label class="form-label">Expresión Regular</label>
          <input id="regex-pattern" class="form-control form-control-sans" placeholder="([a-z]+)\\d+" oninput="runRegex()"></div>
        <div class="form-group"><label class="form-label">Flags</label>
          <input id="regex-flags" class="form-control form-control-sans" value="gim" oninput="runRegex()"></div>
      </div>
      <div class="form-group mb-4"><label class="form-label">Texto de prueba</label>
        <textarea id="regex-text" class="form-control" rows="5" oninput="runRegex()" placeholder="Ingresa el texto de prueba..."></textarea>
      </div>
      <div id="regex-matches" class="glass-panel p-4" style="min-height:60px;"></div>
    </div>`;

  window.runRegex = function() {
    const pat = document.getElementById('regex-pattern').value;
    const flags = document.getElementById('regex-flags').value;
    const text = document.getElementById('regex-text').value;
    const out = document.getElementById('regex-matches');
    if (!pat || !text) { out.innerHTML = '<p class="text-muted">Ingresa un patrón y texto para ver los matches.</p>'; return; }
    try {
      const re = new RegExp(pat, flags);
      const matches = [...text.matchAll(re)];
      if (matches.length === 0) { out.innerHTML = '<p style="color:var(--color-error);">Sin coincidencias</p>'; return; }
      out.innerHTML = `<p class="mb-2" style="color:var(--color-secondary);">✓ ${matches.length} coincidencia(s)</p>` + matches.map((m, i) => `<div class="code-block-wrapper mb-2"><div class="code-block-header"><span class="code-block-desc">Match ${i+1} — índice ${m.index}</span></div><pre class="code-block-pre"><code class="code-block-code">${m[0]}</code></pre></div>`).join('');
    } catch(e) { out.innerHTML = `<p style="color:var(--color-error);">Error en regex: ${e.message}</p>`; }
  };
}
