/** markdown-to-html.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8 flex justify-between items-end">
      <div>
        <h1 class="text-gradient mb-2">Markdown to HTML</h1>
        <p class="mb-0">Transforma texto Markdown a HTML listo para usar.</p>
      </div>
      <div class="flex gap-2">
        <button id="btn-md-convert" class="btn btn-primary ripple">Convertir</button>
        <button id="btn-md-preview" class="btn btn-outline ripple">Vista Previa</button>
      </div>
    </header>
    <div class="grid gap-6 lg:grid-cols-2" style="min-height:50vh;">
      <div class="glass-panel p-6 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">Markdown</label>
          <button id="btn-md-clear" class="btn btn-sm btn-outline" style="border:none;">Limpiar</button>
        </div>
        <textarea id="md-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" rows="16" placeholder="# Título&#10;&#10;**Negrita** y *cursiva*&#10;&#10;- Lista&#10;- de elementos"></textarea>
      </div>
      <div class="glass-panel p-6 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">HTML / Vista Previa</label>
          <div class="flex gap-2">
            <button id="btn-md-toggle" class="btn btn-sm btn-secondary">Código</button>
            <button id="btn-md-copy" class="btn btn-sm btn-secondary">Copiar</button>
          </div>
        </div>
        <div id="md-preview-frame" class="flex-1 glass-panel p-4" style="overflow:auto;"></div>
        <textarea id="md-output" class="form-control flex-1 hidden" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
    </div>`;

  const input = document.getElementById('md-input');
  const output = document.getElementById('md-output');
  const preview = document.getElementById('md-preview-frame');
  const btnConvert = document.getElementById('btn-md-convert');
  const btnPreview = document.getElementById('btn-md-preview');
  const btnClear = document.getElementById('btn-md-clear');
  const btnCopy = document.getElementById('btn-md-copy');
  const btnToggle = document.getElementById('btn-md-toggle');

  function mdToHtml(md) {
    let html = md;
    // Code blocks (```)
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
      return '<pre><code class="language-' + lang + '">' + esc(code.trimEnd()) + '</code></pre>';
    });
    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    // Images
    html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" style="max-width:100%;">');
    // Links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
    // Headings
    html = html.replace(/^######\s+(.+)$/gm, '<h6>$1</h6>');
    html = html.replace(/^#####\s+(.+)$/gm, '<h5>$1</h5>');
    html = html.replace(/^####\s+(.+)$/gm, '<h4>$1</h4>');
    html = html.replace(/^###\s+(.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^##\s+(.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^#\s+(.+)$/gm, '<h1>$1</h1>');
    // Horizontal rule
    html = html.replace(/^---+$/gm, '<hr>');
    // Bold and italic
    html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    // Strikethrough
    html = html.replace(/~~(.+?)~~/g, '<del>$1</del>');
    // Blockquotes
    html = html.replace(/^>\s+(.+)$/gm, '<blockquote>$1</blockquote>');
    // Unordered lists
    html = html.replace(/^[\-\*]\s+(.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>\n?)+/g, match => '<ul>' + match + '</ul>');
    // Ordered lists
    html = html.replace(/^\d+\.\s+(.+)$/gm, '<li>$1</li>');
    // Tables
    html = html.replace(/^\|(.+)\|$/gm, (match, content) => {
      const cells = content.split('|').map(c => c.trim());
      if (cells.every(c => /^[\-:]+$/.test(c))) return '';
      return '<tr>' + cells.map(c => '<td style="padding:4px 8px;border:1px solid rgba(255,255,255,0.1);">' + c + '</td>').join('') + '</tr>';
    });
    html = html.replace(/(<tr>.*<\/tr>\n?)+/g, match => '<table style="border-collapse:collapse;width:100%;">' + match + '</table>');
    // Paragraphs (lines not starting with < and not blank)
    html = html.replace(/^(?!<)(.+)$/gm, (match, content) => {
      if (content.trim() === '') return '';
      return '<p>' + content + '</p>';
    });
    return html;
  }

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function convert() {
    const md = input.value;
    const html = mdToHtml(md);
    output.value = html;
    preview.innerHTML = html;
  }

  if (btnConvert) btnConvert.addEventListener('click', convert);
  if (btnPreview) btnPreview.addEventListener('click', convert);

  let showingCode = false;
  if (btnToggle) btnToggle.addEventListener('click', () => {
    showingCode = !showingCode;
    if (showingCode) {
      preview.classList.add('hidden');
      output.classList.remove('hidden');
      btnToggle.textContent = 'Vista';
    } else {
      preview.classList.remove('hidden');
      output.classList.add('hidden');
      btnToggle.textContent = 'Código';
    }
  });

  if (btnClear) btnClear.addEventListener('click', () => {
    input.value = '';
    output.value = '';
    preview.innerHTML = '';
  });

  if (btnCopy) btnCopy.addEventListener('click', async () => {
    if (!output.value) return;
    await navigator.clipboard.writeText(output.value);
    btnCopy.textContent = '¡Copiado!';
    setTimeout(() => btnCopy.textContent = 'Copiar', 2000);
  });

  console.log('Markdown to HTML initialized');
}
