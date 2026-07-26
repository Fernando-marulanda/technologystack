/** html-to-markdown.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient mb-2">HTML to Markdown</h1>
      <p class="mb-0">Convierte HTML a texto Markdown limpio.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="grid gap-4 lg:grid-cols-2 mb-4">
        <div class="form-group">
          <label class="form-label">HTML de Entrada</label>
          <textarea id="html-md-input" class="form-control" rows="14" style="font-family:var(--font-family-mono);font-size:13px;" placeholder="<h1>Título</h1>&#10;<p>Texto <strong>negrita</strong></p>&#10;<ul>&#10;  <li>Item</li>&#10;</ul>"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Markdown Resultante</label>
          <textarea id="html-md-output" class="form-control" rows="14" style="font-family:var(--font-family-mono);font-size:13px;background:rgba(0,0,0,0.2);" readonly></textarea>
        </div>
      </div>
      <div class="flex gap-2">
        <button id="btn-html-md-convert" class="btn btn-primary ripple">Convertir →</button>
        <button id="btn-html-md-copy" class="btn btn-secondary ripple">Copiar</button>
        <button id="btn-html-md-clear" class="btn btn-outline ripple">Limpiar</button>
      </div>
    </div>`;

  const input = document.getElementById('html-md-input');
  const output = document.getElementById('html-md-output');
  const btnConvert = document.getElementById('btn-html-md-convert');
  const btnCopy = document.getElementById('btn-html-md-copy');
  const btnClear = document.getElementById('btn-html-md-clear');

  function stripTags(html) {
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent || '';
  }

  function htmlToMd(html) {
    let md = html;
    // Normalize whitespace in tags
    md = md.replace(/>\s+</g, '>\n<');

    // Code blocks
    md = md.replace(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/gi, (_, code) => {
      return '\n```\n' + stripTags(code).trim() + '\n```\n';
    });
    md = md.replace(/<pre[^>]*>([\s\S]*?)<\/pre>/gi, (_, code) => {
      return '\n```\n' + stripTags(code).trim() + '\n```\n';
    });

    // Inline code
    md = md.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, '`$1`');

    // Headings
    md = md.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '# $1\n');
    md = md.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '## $1\n');
    md = md.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '### $1\n');
    md = md.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, '#### $1\n');
    md = md.replace(/<h5[^>]*>([\s\S]*?)<\/h5>/gi, '##### $1\n');
    md = md.replace(/<h6[^>]*>([\s\S]*?)<\/h6>/gi, '###### $1\n');

    // Bold & italic
    md = md.replace(/<(strong|b)[^>]*>([\s\S]*?)<\/(strong|b)>/gi, '**$2**');
    md = md.replace(/<(em|i)[^>]*>([\s\S]*?)<\/(em|i)>/gi, '*$2*');
    md = md.replace(/<del[^>]*>([\s\S]*?)<\/del>/gi, '~~$1~~');

    // Links
    md = md.replace(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)');
    md = md.replace(/<a[^>]*href='([^']*)'[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)');

    // Images
    md = md.replace(/<img[^>]*src="([^"]*)"[^>]*alt="([^"]*)"[^>]*\/?>/gi, '![$2]($1)');
    md = md.replace(/<img[^>]*alt="([^"]*)"[^>]*src="([^"]*)"[^>]*\/?>/gi, '![$1]($2)');
    md = md.replace(/<img[^>]*src="([^"]*)"[^>]*\/?>/gi, '![]($1)');

    // Horizontal rule
    md = md.replace(/<hr[^>]*\/?>/gi, '\n---\n');

    // Blockquote
    md = md.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, content) => {
      return content.split('\n').map(l => '> ' + stripTags(l).trim()).join('\n') + '\n';
    });

    // Unordered list
    md = md.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, (_, content) => {
      const items = content.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n');
      return '\n' + stripTags(items) + '\n';
    });

    // Ordered list
    md = md.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (_, content) => {
      let idx = 1;
      return '\n' + content.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, () => {
        return idx++ + '. ' + RegExp.$1 + '\n';
      }) + '\n';
    });

    // List items outside lists
    md = md.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n');

    // Tables
    md = md.replace(/<table[^>]*>([\s\S]*?)<\/table>/gi, (_, table) => {
      let result = '';
      const rows = [];
      const trRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
      let trMatch;
      while ((trMatch = trRegex.exec(table))) {
        const cells = [];
        const tdRegex = /<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi;
        let tdMatch;
        while ((tdMatch = tdRegex.exec(trMatch[1]))) {
          cells.push(stripTags(tdMatch[1]).trim());
        }
        rows.push(cells);
      }
      if (rows.length > 0) {
        result += '| ' + rows[0].join(' | ') + ' |\n';
        result += '| ' + rows[0].map(() => '---').join(' | ') + ' |\n';
        for (let i = 1; i < rows.length; i++) {
          result += '| ' + rows[i].join(' | ') + ' |\n';
        }
      }
      return '\n' + result + '\n';
    });

    // Paragraphs
    md = md.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, '$1\n');
    // Line breaks
    md = md.replace(/<br\s*\/?>/gi, '\n');

    // Remove remaining HTML tags
    md = md.replace(/<[^>]+>/g, '');

    // Decode entities
    md = md.replace(/&amp;/g, '&');
    md = md.replace(/&lt;/g, '<');
    md = md.replace(/&gt;/g, '>');
    md = md.replace(/&quot;/g, '"');
    md = md.replace(/&#39;/g, "'");
    md = md.replace(/&nbsp;/g, ' ');

    // Clean up blank lines
    md = md.replace(/\n{3,}/g, '\n\n');
    return md.trim();
  }

  if (btnConvert) btnConvert.addEventListener('click', () => {
    const raw = input.value.trim();
    if (!raw) { output.value = ''; return; }
    output.value = htmlToMd(raw);
  });

  if (btnCopy) btnCopy.addEventListener('click', async () => {
    if (!output.value) return;
    await navigator.clipboard.writeText(output.value);
    btnCopy.textContent = '¡Copiado!';
    setTimeout(() => btnCopy.textContent = 'Copiar', 2000);
  });

  if (btnClear) btnClear.addEventListener('click', () => {
    input.value = '';
    output.value = '';
  });

  console.log('HTML to Markdown initialized');
}
