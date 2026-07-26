/** text-diff.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Text Diff</h1><p>Compara dos bloques de texto y resalta las diferencias línea por línea.</p></header>
    <div class="glass-panel p-6">
      <div class="grid gap-4 lg:grid-cols-2 mb-4">
        <div class="form-group"><label class="form-label">Texto Original</label>
          <textarea id="diff-a" class="form-control" rows="10" placeholder="Texto original..."></textarea>
        </div>
        <div class="form-group"><label class="form-label">Texto Nuevo</label>
          <textarea id="diff-b" class="form-control" rows="10" placeholder="Texto modificado..."></textarea>
        </div>
      </div>
      <button class="btn btn-primary w-full mb-6" onclick="runDiff()">Comparar</button>
      <div id="diff-output" class="glass-panel p-4" style="font-family:var(--font-family-mono);font-size:13px;min-height:80px;white-space:pre;overflow:auto;"></div>
    </div>`;
  window.runDiff = () => {
    const a = document.getElementById('diff-a').value.split('\n');
    const b = document.getElementById('diff-b').value.split('\n');
    const out = document.getElementById('diff-output');
    const max = Math.max(a.length, b.length);
    let html = '';
    for(let i=0;i<max;i++) {
      const la = a[i] ?? '';
      const lb = b[i] ?? '';
      if(la === lb) html += `<div style="padding:2px 8px;">${esc(la)}</div>`;
      else {
        if(la) html += `<div style="background:rgba(239,68,68,0.15);color:#FCA5A5;padding:2px 8px;">- ${esc(la)}</div>`;
        if(lb) html += `<div style="background:rgba(34,197,94,0.15);color:#86EFAC;padding:2px 8px;">+ ${esc(lb)}</div>`;
      }
    }
    out.innerHTML = html || '<span style="color:var(--color-text-muted);">Los textos son idénticos.</span>';
  };
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
}
