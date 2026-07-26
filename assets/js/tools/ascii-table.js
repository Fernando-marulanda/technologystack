/** ascii-table.js */
export function init() {
  const rows = Array.from({length:95},(_,i)=>{
    const code = i+32; const char = String.fromCharCode(code);
    return `<tr><td style="padding:6px 12px;border-bottom:1px solid var(--color-border);font-family:var(--font-family-mono);color:var(--color-primary);">${code}</td><td style="padding:6px 12px;border-bottom:1px solid var(--color-border);font-family:var(--font-family-mono);color:var(--color-secondary);">${code.toString(16).padStart(2,'0').toUpperCase()}</td><td style="padding:6px 12px;border-bottom:1px solid var(--color-border);font-family:var(--font-family-mono);">${char==='<'?'&lt;':char==='>'?'&gt;':char}</td></tr>`;
  }).join('');
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">ASCII Table</h1><p>Tabla de referencia completa de caracteres ASCII imprimibles (32-126).</p></header>
    <div class="glass-panel p-4" style="overflow:auto;">
      <table style="width:100%;border-collapse:collapse;">
        <thead><tr style="border-bottom:2px solid var(--color-primary);">
          <th style="padding:8px 12px;text-align:left;font-size:12px;text-transform:uppercase;">DEC</th>
          <th style="padding:8px 12px;text-align:left;font-size:12px;text-transform:uppercase;">HEX</th>
          <th style="padding:8px 12px;text-align:left;font-size:12px;text-transform:uppercase;">CHAR</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}
