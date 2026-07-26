/** mime-types.js */
export function init() {
  const mimes = {
    'html':'text/html','htm':'text/html','css':'text/css','js':'application/javascript','json':'application/json','xml':'application/xml','svg':'image/svg+xml','png':'image/png','jpg':'image/jpeg','jpeg':'image/jpeg','gif':'image/gif','webp':'image/webp','ico':'image/x-icon','pdf':'application/pdf','zip':'application/zip','tar':'application/x-tar','gz':'application/gzip','mp4':'video/mp4','mp3':'audio/mpeg','wav':'audio/wav','ogg':'audio/ogg','woff':'font/woff','woff2':'font/woff2','ttf':'font/ttf','csv':'text/csv','md':'text/markdown','yaml':'application/yaml','sh':'application/x-sh','py':'text/x-python','go':'text/x-go','rs':'text/x-rust'
  };
  const rows = Object.entries(mimes).map(([ext,mime])=>`<tr><td style="padding:8px 12px;border-bottom:1px solid var(--color-border);font-family:var(--font-family-mono);color:var(--color-primary);">.${ext}</td><td style="padding:8px 12px;border-bottom:1px solid var(--color-border);font-family:var(--font-family-mono);">${mime}</td></tr>`).join('');
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">MIME Types Reference</h1><p>Tabla de referencia de tipos MIME más comunes.</p></header>
    <div class="form-group mb-4"><input class="form-control form-control-sans" oninput="filterMimes(this.value)" placeholder="Filtrar por extensión o tipo..."></div>
    <div class="glass-panel" style="overflow:auto;">
      <table style="width:100%;border-collapse:collapse;" id="mime-table">
        <thead><tr><th style="padding:10px 12px;text-align:left;font-size:12px;text-transform:uppercase;">Extensión</th><th style="padding:10px 12px;text-align:left;font-size:12px;text-transform:uppercase;">MIME Type</th></tr></thead>
        <tbody id="mime-body">${rows}</tbody>
      </table>
    </div>`;
  window.filterMimes = (q) => {
    const filtered = Object.entries(mimes).filter(([e,m])=>e.includes(q)||m.includes(q));
    document.getElementById('mime-body').innerHTML = filtered.map(([ext,mime])=>`<tr><td style="padding:8px 12px;border-bottom:1px solid var(--color-border);font-family:var(--font-family-mono);color:var(--color-primary);">.${ext}</td><td style="padding:8px 12px;border-bottom:1px solid var(--color-border);font-family:var(--font-family-mono);">${mime}</td></tr>`).join('');
  };
}
