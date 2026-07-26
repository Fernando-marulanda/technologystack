/** case-converter.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Case Converter</h1><p>Convierte texto entre diferentes formatos de capitalización.</p></header>
    <div class="glass-panel p-6 max-w-2xl mx-auto">
      <div class="form-group mb-4"><label class="form-label">Texto de entrada</label>
        <textarea id="case-input" class="form-control" rows="4" placeholder="Ingresa tu texto aquí..."></textarea>
      </div>
      <div class="flex flex-wrap gap-2 mb-6">
        <button class="btn btn-sm btn-primary" onclick="cc('upper')">UPPER CASE</button>
        <button class="btn btn-sm btn-outline" onclick="cc('lower')">lower case</button>
        <button class="btn btn-sm btn-outline" onclick="cc('title')">Title Case</button>
        <button class="btn btn-sm btn-outline" onclick="cc('camel')">camelCase</button>
        <button class="btn btn-sm btn-outline" onclick="cc('pascal')">PascalCase</button>
        <button class="btn btn-sm btn-outline" onclick="cc('snake')">snake_case</button>
        <button class="btn btn-sm btn-outline" onclick="cc('kebab')">kebab-case</button>
      </div>
      <div class="form-group"><label class="form-label">Resultado</label>
        <textarea id="case-output" class="form-control" rows="4" readonly></textarea>
      </div>
    </div>`;
  window.cc = (type) => {
    const t = document.getElementById('case-input').value;
    const words = t.trim().split(/[\s_-]+/);
    const out = document.getElementById('case-output');
    const title = w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    if(type==='upper') out.value = t.toUpperCase();
    if(type==='lower') out.value = t.toLowerCase();
    if(type==='title') out.value = words.map(title).join(' ');
    if(type==='camel') out.value = words[0].toLowerCase() + words.slice(1).map(title).join('');
    if(type==='pascal') out.value = words.map(title).join('');
    if(type==='snake') out.value = words.map(w=>w.toLowerCase()).join('_');
    if(type==='kebab') out.value = words.map(w=>w.toLowerCase()).join('-');
  };
}
