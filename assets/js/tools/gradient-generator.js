/** gradient-generator.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">CSS Gradient Generator</h1><p>Diseña gradientes de CSS visualmente y copia el código.</p></header>
    <div class="glass-panel p-6">
      <div class="grid gap-6 lg:grid-cols-2">
        <div>
          <div class="grid gap-4 sm:grid-cols-2 mb-4">
            <div class="form-group"><label class="form-label">Color 1</label><input type="color" id="gg-c1" value="#3B82F6" oninput="updateGrad()" style="width:100%;height:48px;border:none;border-radius:8px;cursor:pointer;"></div>
            <div class="form-group"><label class="form-label">Color 2</label><input type="color" id="gg-c2" value="#8B5CF6" oninput="updateGrad()" style="width:100%;height:48px;border:none;border-radius:8px;cursor:pointer;"></div>
          </div>
          <div class="form-group mb-4"><label class="form-label">Tipo</label>
            <select id="gg-type" class="form-control form-control-sans" oninput="updateGrad()">
              <option value="linear">Linear</option><option value="radial">Radial</option>
            </select>
          </div>
          <div class="form-group mb-4" id="gg-angle-wrap"><label class="form-label">Ángulo: <span id="gg-angle-val">135°</span></label>
            <input type="range" id="gg-angle" min="0" max="360" value="135" oninput="document.getElementById('gg-angle-val').textContent=this.value+'°';updateGrad()" style="width:100%;accent-color:var(--color-primary);">
          </div>
        </div>
        <div>
          <div id="gg-preview" style="height:200px;border-radius:12px;margin-bottom:16px;background:linear-gradient(135deg,#3B82F6,#8B5CF6);"></div>
          <div class="code-block-wrapper">
            <div class="code-block-header"><span class="code-block-desc">CSS</span><button class="code-block-btn-copy" onclick="navigator.clipboard.writeText(document.getElementById('gg-code').textContent)">Copiar</button></div>
            <pre class="code-block-pre"><code id="gg-code" class="code-block-code"></code></pre>
          </div>
        </div>
      </div>
    </div>`;
  window.updateGrad = () => {
    const c1 = document.getElementById('gg-c1').value;
    const c2 = document.getElementById('gg-c2').value;
    const type = document.getElementById('gg-type').value;
    const angle = document.getElementById('gg-angle').value;
    document.getElementById('gg-angle-wrap').style.display = type==='radial'?'none':'';
    const css = type==='linear' ? `linear-gradient(${angle}deg, ${c1}, ${c2})` : `radial-gradient(circle, ${c1}, ${c2})`;
    document.getElementById('gg-preview').style.background = css;
    document.getElementById('gg-code').textContent = `background: ${css};`;
  };
  window.updateGrad();
}
