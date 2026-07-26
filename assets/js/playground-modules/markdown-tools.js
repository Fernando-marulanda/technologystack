/**
 * markdown-tools.js
 * Markdown Playground: editor con preview en vivo, exportar HTML, TOC, highlighting.
 */

function parseMarkdown(md) {
  let html = md;
  html = html.replace(/^```(\w*)\n([\s\S]*?)^```/gm, (_, lang, code) => `<pre class="pg-md-code-block"><code class="language-${lang || 'text'}">${escapeHtml(code.trim())}</code></pre>`);
  html = html.replace(/`([^`]+)`/g, '<code class="pg-md-inline">$1</code>');
  html = html.replace(/^### (.+)$/gm, '<h3 id="$1">$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2 id="$1">$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1 id="$1">$1</h1>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  html = html.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');
  html = html.replace(/^\- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>');
  html = html.replace(/(<li>.*<\/li>\n?)+/g, m => `<ul>${m}</ul>`);
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" style="max-width:100%">');
  html = html.replace(/^---$/gm, '<hr>');
  html = html.replace(/^\|(.+)\|$/gm, (_, content) => {
    const cells = content.split('|').map(c => c.trim());
    if (cells.every(c => /^[-:]+$/.test(c))) return '<!--sep-->';
    return `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
  });
  html = html.replace(/((<tr>.*<\/tr>\n?)+)/g, m => {
    const cleaned = m.replace(/<!--sep-->\n?/g, '');
    if (!cleaned.trim()) return '';
    return `<table class="pg-md-table">${cleaned}</table>`;
  });
  html = html.replace(/\n{2,}/g, '\n\n');
  html = html.split('\n').map(line => {
    if (line.startsWith('<h') || line.startsWith('<pre') || line.startsWith('<ul') || line.startsWith('<li') || line.startsWith('<table') || line.startsWith('<tr') || line.startsWith('<blockquote') || line.startsWith('<hr') || line.startsWith('<img') || line.startsWith('<!--')) return line;
    if (line.trim() === '') return '<br>';
    return `<p>${line}</p>`;
  }).join('\n');
  return html;
}

function escapeHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function generateTOC(md) {
  const headers = [];
  const re = /^(#{1,6})\s+(.+)$/gm;
  let match;
  while ((match = re.exec(md)) !== null) {
    const level = match[1].length;
    const text = match[2];
    headers.push({ level, text, id: text.toLowerCase().replace(/[^\w]+/g, '-') });
  }
  if (headers.length === 0) return '';
  let html = '<div class="pg-md-toc"><h4>Tabla de contenidos</h4><ul>';
  headers.forEach(h => { html += `<li style="padding-left:${(h.level - 1) * 16}px"><a href="#${h.id}">${h.text}</a></li>`; });
  html += '</ul></div>';
  return html;
}

export function render(pg, container) {
  container.innerHTML = `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category || 'Web'}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="pg-md-tools">
      <div class="playground-toolbar">
        <div class="playground-toolbar-left">
          <button class="btn btn-outline btn-sm" id="pg-md-bold">Negrita</button>
          <button class="btn btn-outline btn-sm" id="pg-md-italic">Cursiva</button>
          <button class="btn btn-outline btn-sm" id="pg-md-code">Codigo</button>
          <button class="btn btn-outline btn-sm" id="pg-md-link">Enlace</button>
          <button class="btn btn-outline btn-sm" id="pg-md-img">Imagen</button>
          <button class="btn btn-outline btn-sm" id="pg-md-list">Lista</button>
          <button class="btn btn-outline btn-sm" id="pg-md-table">Tabla</button>
        </div>
        <div class="playground-toolbar-right">
          <button class="btn btn-outline btn-sm" id="pg-md-toc-btn">TOC</button>
          <button class="btn btn-outline btn-sm" id="pg-md-export">Exportar HTML</button>
          <button class="btn btn-outline btn-sm" id="pg-md-copy">Copiar</button>
        </div>
      </div>
      <div class="playground-split">
        <div class="playground-editor-pane">
          <div class="playground-pane-header">
            <span>Markdown</span>
            <span id="pg-md-lines" class="text-muted"></span>
          </div>
          <textarea class="playground-textarea" id="pg-md-editor" spellcheck="false" placeholder="Escribe Markdown aqui...">${escapeHtml(pg.defaultCode || '')}</textarea>
        </div>
        <div class="playground-result-pane">
          <div class="playground-pane-header">
            <span>Vista previa</span>
          </div>
          <div class="pg-md-preview" id="pg-md-preview"></div>
        </div>
      </div>
    </div>
  `;

  if (pg.examples && pg.examples.length) {
    const exDiv = document.createElement('div');
    exDiv.className = 'playground-examples';
    exDiv.innerHTML = '<h4>Ejemplos</h4>' + pg.examples.map(ex =>
      `<button class="btn btn-outline btn-sm playground-example-btn" data-code="${encodeURIComponent(ex.code)}">${ex.title}</button>`
    ).join('');
    container.appendChild(exDiv);
  }

  const editor = document.getElementById('pg-md-editor');
  const preview = document.getElementById('pg-md-preview');
  const linesEl = document.getElementById('pg-md-lines');

  function updatePreview() {
    const md = editor.value;
    preview.innerHTML = parseMarkdown(md);
    linesEl.textContent = `${md.split('\n').length} lineas`;
    try { localStorage.setItem(`pg-${pg.slug}`, editor.value); } catch {}
  }

  function insertAtCursor(before, after = '') {
    const s = editor.selectionStart, e = editor.selectionEnd;
    const selected = editor.value.substring(s, e);
    editor.value = editor.value.substring(0, s) + before + selected + after + editor.value.substring(e);
    editor.selectionStart = s + before.length;
    editor.selectionEnd = s + before.length + selected.length;
    editor.focus();
    updatePreview();
  }

  document.getElementById('pg-md-bold').addEventListener('click', () => insertAtCursor('**', '**'));
  document.getElementById('pg-md-italic').addEventListener('click', () => insertAtCursor('*', '*'));
  document.getElementById('pg-md-code').addEventListener('click', () => insertAtCursor('`', '`'));
  document.getElementById('pg-md-link').addEventListener('click', () => insertAtCursor('[', '](url)'));
  document.getElementById('pg-md-img').addEventListener('click', () => insertAtCursor('![alt](', ')'));
  document.getElementById('pg-md-list').addEventListener('click', () => insertAtCursor('\n- '));
  document.getElementById('pg-md-table').addEventListener('click', () => insertAtCursor('\n| Columna 1 | Columna 2 | Columna 3 |\n|----------|----------|----------|\n| Dato 1   | Dato 2   | Dato 3   |\n'));

  document.getElementById('pg-md-toc-btn').addEventListener('click', () => {
    const toc = generateTOC(editor.value);
    if (toc) insertAtCursor(toc + '\n\n');
  });

  document.getElementById('pg-md-export').addEventListener('click', () => {
    const html = `<!DOCTYPE html>\n<html>\n<head>\n<meta charset="UTF-8">\n<title>Documento</title>\n<style>\nbody { font-family: system-ui; max-width: 800px; margin: 0 auto; padding: 2rem; line-height: 1.6; }\ntable { border-collapse: collapse; width: 100%; }\n td, th { border: 1px solid #ddd; padding: 8px; }\ncode { background: #f4f4f4; padding: 2px 6px; border-radius: 4px; }\npre { background: #1a1a2e; color: #e0e0e0; padding: 16px; border-radius: 8px; overflow-x: auto; }\nblockquote { border-left: 4px solid #3B82F6; margin: 0; padding: 8px 16px; color: #666; }\n</style>\n</head>\n<body>\n${parseMarkdown(editor.value)}\n</body>\n</html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'documento.html';
    a.click();
  });

  document.getElementById('pg-md-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(preview.innerHTML); if (window.showToast) window.showToast('HTML copiado', 'success'); } catch {}
  });

  editor.addEventListener('input', updatePreview);
  editor.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') { e.preventDefault(); insertAtCursor('  '); }
  });

  const saved = localStorage.getItem(`pg-${pg.slug}`);
  if (saved) editor.value = saved;
  updatePreview();
}
