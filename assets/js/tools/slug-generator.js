/** slug-generator.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Slug Generator</h1><p>Convierte texto a slugs amigables para URLs y SEO.</p></header>
    <div class="glass-panel p-6 max-w-xl mx-auto">
      <div class="form-group mb-6"><label class="form-label">Texto de entrada</label>
        <input id="slug-input" class="form-control form-control-sans" oninput="genSlug()" placeholder="Mi Artículo Sobre Diseño Web en 2026">
      </div>
      <div class="code-block-wrapper mb-4"><div class="code-block-header"><span class="code-block-desc">Slug generado</span><button class="code-block-btn-copy" onclick="navigator.clipboard.writeText(document.getElementById('slug-out').textContent)">Copiar</button></div>
        <pre class="code-block-pre"><code id="slug-out" class="code-block-code"></code></pre>
      </div>
    </div>`;
  window.genSlug = () => {
    const t = document.getElementById('slug-input').value;
    const slug = t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\s-]/g,'').trim().replace(/[\s]+/g,'-').replace(/-+/g,'-');
    document.getElementById('slug-out').textContent = slug;
  };
  window.genSlug();
}
