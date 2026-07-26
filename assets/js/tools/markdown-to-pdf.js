/**
 * markdown-to-pdf.js
 * Exporta documentos Markdown a formato PDF.
 */
export function init() {
  const sampleMd = `# Documento de Ejemplo

## Introducción

Este es un **documento Markdown** de ejemplo que puedes usar como plantilla. Puedes editarlo libremente.

## Características

- **Negrita** y *cursiva*
- Listas con viñetas
- Enlaces a [Google](https://google.com)
- Código en línea: \`const x = 42;\`

## Código

\`\`\`javascript
function saludo(nombre) {
  return \`Hola, \${nombre}!\`;
}

console.log(saludo('Mundo'));
\`\`\`

## Tabla

| Nombre | Edad | Ciudad |
|--------|------|--------|
| Ana | 25 | Madrid |
| Juan | 30 | Barcelona |
| María | 28 | Valencia |

## Blockquote

> "La simplicidad es la sofisticación suprema."
> — Leonardo da Vinci

## Conclusión

Fin del documento.`;

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Markdown to PDF</h1><p>Exporta documentos Markdown a formato PDF.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:70vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">Markdown</label>
          <div class="flex gap-2">
            <button class="btn btn-sm btn-outline" onclick="m2pLoadSample()">Ejemplo</button>
            <button class="btn btn-sm btn-outline" onclick="document.getElementById('m2p-input').value='';m2pUpdate();">Limpiar</button>
          </div>
        </div>
        <textarea id="m2p-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" oninput="m2pUpdate()">${escHtml(sampleMd)}</textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">Vista Previa</label>
          <div class="flex gap-2">
            <button class="btn btn-sm btn-primary" onclick="m2pPrint()">Imprimir / PDF</button>
            <button class="btn btn-sm btn-secondary" onclick="m2pDownloadHTML()">Descargar HTML</button>
          </div>
        </div>
        <div id="m2p-preview" class="flex-1" style="overflow-y:auto;background:var(--color-bg,#fff);color:var(--color-text,#222);padding:1.5rem;border-radius:8px;border:1px solid var(--color-border);"></div>
      </div>
    </div>`;

  console.log('Markdown to PDF initialized');

  function escHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  window.m2pLoadSample = function() {
    document.getElementById('m2p-input').value = sampleMd;
    m2pUpdate();
  };

  window.m2pUpdate = function() {
    const md = document.getElementById('m2p-input').value;
    const html = mdToHtml(md);
    const preview = document.getElementById('m2p-preview');
    if (preview) preview.innerHTML = html;
  };

  window.m2pPrint = function() {
    const md = document.getElementById('m2p-input').value;
    const html = mdToHtml(md);

    const printWin = window.open('', '_blank');
    printWin.document.write(`<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Documento Markdown</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 0 auto; padding: 2rem; line-height: 1.6; color: #222; }
  h1 { border-bottom: 2px solid #eee; padding-bottom: 0.5rem; }
  h2 { border-bottom: 1px solid #eee; padding-bottom: 0.3rem; }
  pre { background: #f5f5f5; padding: 1rem; border-radius: 4px; overflow-x: auto; }
  code { background: #f0f0f0; padding: 2px 4px; border-radius: 3px; font-size: 0.9em; }
  pre code { background: none; padding: 0; }
  table { border-collapse: collapse; width: 100%; margin: 1rem 0; }
  th, td { border: 1px solid #ddd; padding: 8px 12px; text-align: left; }
  th { background: #f5f5f5; }
  blockquote { border-left: 4px solid #ddd; margin: 1rem 0; padding: 0.5rem 1rem; color: #666; }
  ul, ol { padding-left: 2rem; }
  a { color: #0066cc; }
  @media print { body { padding: 0; } }
</style>
</head>
<body>${html}</body>
</html>`);
    printWin.document.close();
    printWin.focus();
    setTimeout(() => printWin.print(), 300);
  };

  window.m2pDownloadHTML = function() {
    const md = document.getElementById('m2p-input').value;
    const html = mdToHtml(md);
    const fullHtml = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Documento Markdown</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 0 auto; padding: 2rem; line-height: 1.6; }
  h1 { border-bottom: 2px solid #eee; padding-bottom: 0.5rem; }
  pre { background: #f5f5f5; padding: 1rem; border-radius: 4px; overflow-x: auto; }
  code { background: #f0f0f0; padding: 2px 4px; border-radius: 3px; font-size: 0.9em; }
  pre code { background: none; padding: 0; }
  table { border-collapse: collapse; width: 100%; margin: 1rem 0; }
  th, td { border: 1px solid #ddd; padding: 8px 12px; }
  th { background: #f5f5f5; }
  blockquote { border-left: 4px solid #ddd; margin: 1rem 0; padding: 0.5rem 1rem; color: #666; }
</style>
</head>
<body>${html}</body>
</html>`;
    const blob = new Blob([fullHtml], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'documento.html';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  function mdToHtml(md) {
    let html = md;

    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
      return `<pre><code class="language-${lang}">${escHtml(code.trimEnd())}</code></pre>`;
    });

    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

    html = html.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');

    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');

    const lines = html.split('\n');
    const result = [];
    let inTable = false;
    let tableHtml = '';

    lines.forEach(line => {
      const trimmed = line.trim();
      if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
        if (trimmed.replace(/[|\s\-:]/g, '') === '' && inTable) return;
        const cells = trimmed.split('|').slice(1, -1).map(c => c.trim());
        if (!inTable) {
          inTable = true;
          tableHtml = '<table><thead><tr>' + cells.map(c => `<th>${c}</th>`).join('') + '</tr></thead><tbody>';
        } else {
          tableHtml += '<tr>' + cells.map(c => `<td>${c}</td>`).join('') + '</tr>';
        }
      } else {
        if (inTable) {
          inTable = false;
          result.push(tableHtml + '</tbody></table>');
          tableHtml = '';
        }
        result.push(line);
      }
    });
    if (inTable) result.push(tableHtml + '</tbody></table>');

    html = result.join('\n');

    html = html.replace(/^(\s*<h[1-6]>.*<\/h[1-6]>)\n\n/gm, '$1\n');
    html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>\n?)+/g, m => '<ul>' + m + '</ul>');

    html = html.replace(/\n{2,}/g, '\n\n');
    html = html.split('\n').map(line => {
      const trimmed = line.trim();
      if (!trimmed) return '';
      if (trimmed.startsWith('<h') || trimmed.startsWith('<pre') || trimmed.startsWith('<ul') || trimmed.startsWith('<ol') || trimmed.startsWith('<li') || trimmed.startsWith('<table') || trimmed.startsWith('<thead') || trimmed.startsWith('<tbody') || trimmed.startsWith('<tr') || trimmed.startsWith('<th') || trimmed.startsWith('<td') || trimmed.startsWith('<blockquote') || trimmed.startsWith('</')) return line;
      return '<p>' + trimmed + '</p>';
    }).join('\n');

    return html;
  }

  m2pUpdate();
}