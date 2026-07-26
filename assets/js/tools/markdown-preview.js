/** markdown-preview.js */
export function init() {
  function parseMarkdown(md) {
    return md
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/^### (.+)$/gm,'<h3>$1</h3>')
      .replace(/^## (.+)$/gm,'<h2>$1</h2>')
      .replace(/^# (.+)$/gm,'<h1>$1</h1>')
      .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
      .replace(/\*(.+?)\*/g,'<em>$1</em>')
      .replace(/`(.+?)`/g,'<code style="background:rgba(255,255,255,0.1);padding:2px 6px;border-radius:4px;font-family:var(--font-family-mono);">$1</code>')
      .replace(/\[(.+?)\]\((.+?)\)/g,'<a href="$2" style="color:var(--color-primary);">$1</a>')
      .replace(/^> (.+)$/gm,'<blockquote style="border-left:3px solid var(--color-primary);padding-left:12px;margin:8px 0;color:var(--color-text-muted);">$1</blockquote>')
      .replace(/^- (.+)$/gm,'<li style="list-style:disc;margin-left:20px;">$1</li>')
      .replace(/\n/g,'<br>');
  }
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Markdown Preview</h1><p>Escribe Markdown y ve la previsualización en tiempo real.</p></header>
    <div class="grid gap-4 lg:grid-cols-2" style="height:70vh;">
      <div class="glass-panel p-4 flex flex-col"><label class="form-label mb-2">Editor Markdown</label>
        <textarea id="md-input" class="form-control flex-1" oninput="renderMD()" style="resize:none;font-family:var(--font-family-mono);font-size:13px;"># Hello World

**Bold text** and *italic text*

## Listas
- Item 1
- Item 2

> Esto es una cita

\`código inline\`

[Link](https://example.com)</textarea>
      </div>
      <div class="glass-panel p-4 overflow-auto"><label class="form-label mb-2">Preview</label>
        <div id="md-preview" style="line-height:1.8;"></div>
      </div>
    </div>`;
  window.renderMD = () => { document.getElementById('md-preview').innerHTML = parseMarkdown(document.getElementById('md-input').value); };
  window.renderMD();
}
