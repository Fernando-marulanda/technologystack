/**
 * diff-viewer.js
 * Comparador de diffs lado a lado para texto, JSON, HTML, CSS, JS.
 */

export function render(pg, container) {
  container.innerHTML = `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category || 'Utilities'}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="pg-diff-tools">
      <div class="playground-toolbar">
        <div class="playground-toolbar-left">
          <button class="btn btn-primary btn-sm" id="pg-diff-run">Comparar</button>
          <button class="btn btn-outline btn-sm" id="pg-diff-clear">Limpiar</button>
          <button class="btn btn-outline btn-sm" id="pg-diff-swap">Intercambiar</button>
        </div>
        <div class="playground-toolbar-right">
          <span class="text-muted" id="pg-diff-stats"></span>
        </div>
      </div>
      <div class="pg-diff-panes">
        <div class="pg-diff-pane">
          <div class="playground-pane-header">
            <span>Texto original</span>
            <span class="text-muted">Lado A</span>
          </div>
          <textarea class="playground-textarea" id="pg-diff-a" spellcheck="false" placeholder="Pega el texto original aqui...">${escapeHtml(pg.defaultCode?.split('\n---\n')[0] || '')}</textarea>
        </div>
        <div class="pg-diff-pane">
          <div class="playground-pane-header">
            <span>Texto modificado</span>
            <span class="text-muted">Lado B</span>
          </div>
          <textarea class="playground-textarea" id="pg-diff-b" spellcheck="false" placeholder="Pega el texto modificado aqui...">${escapeHtml(pg.defaultCode?.split('\n---\n')[1] || '')}</textarea>
        </div>
      </div>
      <div class="pg-diff-view-toggle">
        <button class="btn btn-outline btn-sm active" data-view="split">Lado a lado</button>
        <button class="btn btn-outline btn-sm" data-view="inline">Inline</button>
      </div>
      <div class="pg-diff-result" id="pg-diff-result">
        <div class="pg-diff-empty">Haz clic en "Comparar" para ver las diferencias.</div>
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

  const inputA = document.getElementById('pg-diff-a');
  const inputB = document.getElementById('pg-diff-b');
  const resultEl = document.getElementById('pg-diff-result');
  const statsEl = document.getElementById('pg-diff-stats');
  let viewMode = 'split';

  function escapeHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function computeLCS(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (a[i-1] === b[j-1]) dp[i][j] = dp[i-1][j-1] + 1;
        else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
      }
    }
    const result = [];
    let i = m, j = n;
    while (i > 0 && j > 0) {
      if (a[i-1] === b[j-1]) { result.unshift({ type: 'same', line: a[i-1], aIdx: i-1, bIdx: j-1 }); i--; j--; }
      else if (dp[i-1][j] >= dp[i][j-1]) i--;
      else j--;
    }
    return result;
  }

  function computeDiff(aLines, bLines) {
    const lcs = computeLCS(aLines, bLines);
    const lcsSetA = new Set(lcs.map(l => l.aIdx));
    const lcsSetB = new Set(lcs.map(l => l.bIdx));
    const result = [];
    let ai = 0, bi = 0;
    const lcsIter = lcs[Symbol.iterator]();
    let lcsItem = lcsIter.next().value;

    while (ai < aLines.length || bi < bLines.length) {
      if (lcsItem && ai === lcsItem.aIdx && bi === lcsItem.bIdx) {
        result.push({ type: 'same', a: aLines[ai], b: bLines[bi] });
        ai++; bi++;
        lcsItem = lcsIter.next().value;
      } else if (ai < aLines.length && (bi >= bLines.length || !lcsSetA.has(ai))) {
        result.push({ type: 'removed', a: aLines[ai], b: '' });
        ai++;
      } else if (bi < bLines.length) {
        result.push({ type: 'added', a: '', b: bLines[bi] });
        bi++;
      } else break;
    }
    return result;
  }

  function renderSplitDiff(diff) {
    let html = '<table class="pg-diff-table"><thead><tr><th class="pg-diff-ln">#</th><th>Original</th><th class="pg-diff-ln">#</th><th>Modificado</th></tr></thead><tbody>';
    let aNum = 0, bNum = 0;
    diff.forEach(d => {
      const aLine = d.a !== undefined && d.a !== '' ? ++aNum : '';
      const bLine = d.b !== undefined && d.b !== '' ? ++bNum : '';
      const cls = d.type === 'added' ? 'pg-diff-row-add' : d.type === 'removed' ? 'pg-diff-row-del' : '';
      html += `<tr class="${cls}"><td class="pg-diff-ln">${aLine}</td><td class="pg-diff-cell">${escapeHtml(d.a || '')}</td><td class="pg-diff-ln">${bLine}</td><td class="pg-diff-cell">${escapeHtml(d.b || '')}</td></tr>`;
    });
    html += '</tbody></table>';
    return html;
  }

  function renderInlineDiff(diff) {
    let html = '';
    diff.forEach(d => {
      if (d.type === 'same') html += `<div class="pg-diff-line pg-diff-line-same">  ${escapeHtml(d.a)}</div>`;
      else if (d.type === 'removed') html += `<div class="pg-diff-line pg-diff-line-del">- ${escapeHtml(d.a)}</div>`;
      else html += `<div class="pg-diff-line pg-diff-line-add">+ ${escapeHtml(d.b)}</div>`;
    });
    return html;
  }

  function runDiff() {
    const aLines = inputA.value.split('\n');
    const bLines = inputB.value.split('\n');
    const diff = computeDiff(aLines, bLines);
    const added = diff.filter(d => d.type === 'added').length;
    const removed = diff.filter(d => d.type === 'removed').length;
    const same = diff.filter(d => d.type === 'same').length;
    statsEl.textContent = `+${added} -${removed} ~${same} lineas`;

    if (viewMode === 'split') resultEl.innerHTML = renderSplitDiff(diff);
    else resultEl.innerHTML = renderInlineDiff(diff);
  }

  document.getElementById('pg-diff-run').addEventListener('click', runDiff);
  document.getElementById('pg-diff-clear').addEventListener('click', () => {
    inputA.value = ''; inputB.value = '';
    resultEl.innerHTML = '<div class="pg-diff-empty">Haz clic en "Comparar" para ver las diferencias.</div>';
    statsEl.textContent = '';
  });
  document.getElementById('pg-diff-swap').addEventListener('click', () => {
    const tmp = inputA.value; inputA.value = inputB.value; inputB.value = tmp;
  });

  document.querySelectorAll('.pg-diff-view-toggle button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pg-diff-view-toggle button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      viewMode = btn.dataset.view;
      if (inputA.value || inputB.value) runDiff();
    });
  });

  container.querySelectorAll('.playground-example-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = decodeURIComponent(btn.dataset.code);
      const parts = code.split('\n---\n');
      if (parts.length === 2) { inputA.value = parts[0]; inputB.value = parts[1]; runDiff(); }
    });
  });
}
