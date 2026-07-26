/**
 * markdown-table-generator.js
 * Crea tablas Markdown con editor visual.
 */
export function init() {
  let data = [
    ['Encabezado 1', 'Encabezado 2', 'Encabezado 3'],
    ['Celda 1', 'Celda 2', 'Celda 3'],
    ['Celda 4', 'Celda 5', 'Celda 6']
  ];
  let aligns = ['left', 'center', 'right'];

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Markdown Table Generator</h1><p>Crea tablas Markdown con editor visual.</p></header>
    <div class="glass-panel p-6 max-w-4xl mx-auto">
      <div class="flex gap-3 mb-4">
        <button class="btn btn-sm btn-primary" onclick="mtgAddRow()">+ Fila</button>
        <button class="btn btn-sm btn-primary" onclick="mtgAddCol()">+ Columna</button>
        <button class="btn btn-sm btn-outline" onclick="mtgRemoveRow()">- Fila</button>
        <button class="btn btn-sm btn-outline" onclick="mtgRemoveCol()">- Columna</button>
        <button class="btn btn-sm btn-secondary" onclick="mtgImportCSV()">Importar CSV</button>
      </div>
      <div class="form-group mb-4" id="mtg-csv-import" style="display:none;">
        <label class="form-label">Pegar CSV</label>
        <textarea id="mtg-csv-input" class="form-control" rows="4" style="font-family:var(--font-family-mono);font-size:13px;resize:vertical;" placeholder="col1,col2,col3&#10;a,b,c"></textarea>
        <button class="btn btn-sm btn-primary mt-2" onclick="mtgDoImportCSV()">Importar</button>
      </div>
      <div style="overflow-x:auto;" id="mtg-table-container"></div>
      <div class="flex gap-3 mt-4 mb-4">
        <button class="btn btn-primary" onclick="mtgGenerate()">Generar Markdown</button>
        <button class="btn btn-secondary" onclick="mtgCopy()">Copiar</button>
      </div>
      <div class="code-block-wrapper">
        <div class="code-block-header">
          <span class="code-block-desc">Markdown Generado</span>
          <button class="code-block-btn-copy" onclick="mtgCopy()">Copiar</button>
        </div>
        <pre class="code-block-pre"><code id="mtg-output" class="code-block-code" style="font-size:13px;white-space:pre-wrap;"></code></pre>
      </div>
    </div>`;

  console.log('Markdown Table Generator initialized');

  function renderTable() {
    const container = document.getElementById('mtg-table-container');
    if (!container) return;

    let html = '<table style="width:100%;border-collapse:collapse;">';
    html += '<thead><tr>';
    data[0].forEach((cell, ci) => {
      html += `<td style="padding:6px;border:1px solid var(--color-border);background:rgba(0,0,0,0.2);">
        <div class="flex flex-col gap-1">
          <input class="form-control" style="font-size:12px;padding:4px 6px;" value="${escHtml(cell)}" oninput="mtgEdit(0,${ci},this.value)">
          <div class="flex gap-1">
            <button class="btn btn-sm ${aligns[ci]==='left'?'btn-primary':'btn-outline'}" style="font-size:10px;padding:2px 6px;" onclick="mtgAlign(${ci},'left')">L</button>
            <button class="btn btn-sm ${aligns[ci]==='center'?'btn-primary':'btn-outline'}" style="font-size:10px;padding:2px 6px;" onclick="mtgAlign(${ci},'center')">C</button>
            <button class="btn btn-sm ${aligns[ci]==='right'?'btn-primary':'btn-outline'}" style="font-size:10px;padding:2px 6px;" onclick="mtgAlign(${ci},'right')">R</button>
          </div>
        </div>
      </td>`;
    });
    html += '</tr></thead><tbody>';

    for (let ri = 1; ri < data.length; ri++) {
      html += '<tr>';
      data[ri].forEach((cell, ci) => {
        html += `<td style="padding:6px;border:1px solid var(--color-border);">
          <input class="form-control" style="font-size:12px;padding:4px 6px;" value="${escHtml(cell)}" oninput="mtgEdit(${ri},${ci},this.value)">
        </td>`;
      });
      html += '</tr>';
    }
    html += '</tbody></table>';
    container.innerHTML = html;
  }

  function escHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function padRight(str, len) {
    while (str.length < len) str += ' ';
    return str;
  }

  function padLeft(str, len) {
    while (str.length < len) str = ' ' + str;
    return str;
  }

  function padCenter(str, len) {
    while (str.length < len) {
      if (str.length % 2 === 0) str += ' ';
      else str = ' ' + str;
    }
    return str;
  }

  function getColWidths() {
    const widths = [];
    for (let ci = 0; ci < data[0].length; ci++) {
      let max = 0;
      data.forEach(row => {
        if (row[ci] && row[ci].length > max) max = row[ci].length;
      });
      widths.push(max);
    }
    return widths;
  }

  window.mtgEdit = function(ri, ci, val) {
    data[ri][ci] = val;
  };

  window.mtgAlign = function(ci, align) {
    aligns[ci] = align;
    renderTable();
    mtgGenerate();
  };

  window.mtgAddRow = function() {
    const cols = data[0].length;
    data.push(new Array(cols).fill(''));
    renderTable();
    mtgGenerate();
  };

  window.mtgAddCol = function() {
    data.forEach(row => row.push(''));
    aligns.push('left');
    renderTable();
    mtgGenerate();
  };

  window.mtgRemoveRow = function() {
    if (data.length <= 2) return;
    data.pop();
    renderTable();
    mtgGenerate();
  };

  window.mtgRemoveCol = function() {
    if (data[0].length <= 1) return;
    data.forEach(row => row.pop());
    aligns.pop();
    renderTable();
    mtgGenerate();
  };

  window.mtgImportCSV = function() {
    const el = document.getElementById('mtg-csv-import');
    el.style.display = el.style.display === 'none' ? 'block' : 'none';
  };

  window.mtgDoImportCSV = function() {
    const raw = document.getElementById('mtg-csv-input').value.trim();
    if (!raw) return;
    const lines = raw.split('\n').filter(l => l.trim());
    data = lines.map(l => l.split(',').map(c => c.trim()));
    aligns = data[0].map(() => 'left');
    renderTable();
    mtgGenerate();
  };

  window.mtgGenerate = function() {
    const widths = getColWidths();
    const sepMap = { left: ':---', center: ':---:', right: '---:' };

    const alignRow = widths.map((w, i) => {
      const sep = sepMap[aligns[i]] || ':---';
      if (w >= sep.length) return sep;
      return sep;
    });

    let md = '';
    md += '| ' + data[0].map((c, i) => padRight(c, widths[i])).join(' | ') + ' |\n';
    md += '| ' + alignRow.join(' | ') + ' |\n';
    for (let ri = 1; ri < data.length; ri++) {
      md += '| ' + data[ri].map((c, i) => {
        if (aligns[i] === 'center') return padCenter(c, widths[i]);
        if (aligns[i] === 'right') return padLeft(c, widths[i]);
        return padRight(c, widths[i]);
      }).join(' | ') + ' |\n';
    }

    document.getElementById('mtg-output').textContent = md.trimEnd();
  };

  window.mtgCopy = async function() {
    const text = document.getElementById('mtg-output').textContent;
    if (text) await navigator.clipboard.writeText(text);
  };

  renderTable();
  mtgGenerate();
}