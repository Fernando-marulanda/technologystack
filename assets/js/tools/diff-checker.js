/** diff-checker.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">File Diff Checker</h1>
      <p>Compara archivos o texto y muestra diferencias lado a lado.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="grid gap-4 lg:grid-cols-2 mb-4">
        <div class="form-group">
          <label class="form-label">Texto Original</label>
          <textarea id="dc-left" class="form-control" rows="12" placeholder="Pega el texto original aquí..." style="font-family:var(--font-family-mono);font-size:13px;"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Texto Modificado</label>
          <textarea id="dc-right" class="form-control" rows="12" placeholder="Pega el texto modificado aquí..." style="font-family:var(--font-family-mono);font-size:13px;"></textarea>
        </div>
      </div>
      <div class="flex gap-2 mb-4">
        <button id="dc-compare" class="btn btn-primary ripple">Comparar</button>
        <button id="dc-clear" class="btn btn-secondary ripple">Limpiar</button>
      </div>
      <div id="dc-stats" class="glass-panel p-4 mb-4" style="min-height:30px;display:none;"></div>
      <div id="dc-output" class="glass-panel p-4" style="min-height:60px;overflow:auto;">
        <span style="color:var(--color-text-muted);font-size:13px;">Pega textos en ambos campos y haz clic en Comparar.</span>
      </div>
    </div>`;

  const leftEl = document.getElementById('dc-left');
  const rightEl = document.getElementById('dc-right');
  const compareBtn = document.getElementById('dc-compare');
  const clearBtn = document.getElementById('dc-clear');
  const statsEl = document.getElementById('dc-stats');
  const outputEl = document.getElementById('dc-output');

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function lcs(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, function () { return new Array(n + 1).fill(0); });
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
    const result = [];
    let i = m, j = n;
    while (i > 0 && j > 0) {
      if (a[i - 1] === b[j - 1]) { result.unshift({ type: 'same', left: i - 1, right: j - 1 }); i--; j--; }
      else if (dp[i - 1][j] >= dp[i][j - 1]) { i--; }
      else { j--; }
    }
    return result;
  }

  function compare() {
    const leftLines = leftEl.value.split('\n');
    const rightLines = rightEl.value.split('\n');
    const matches = lcs(leftLines, rightLines);

    const matchSet = new Set();
    matches.forEach(function (m) { matchSet.add('L' + m.left); matchSet.add('R' + m.right); });

    const leftChanges = [], rightChanges = [];
    let li = 0, ri = 0, mi = 0;

    const ops = [];
    while (li < leftLines.length || ri < rightLines.length) {
      if (mi < matches.length && li < leftLines.length && ri < rightLines.length && matches[mi].left === li && matches[mi].right === ri) {
        ops.push({ type: 'same', left: leftLines[li], right: rightLines[ri], leftNum: li + 1, rightNum: ri + 1 });
        li++; ri++; mi++;
      } else {
        if (li < leftLines.length && (mi >= matches.length || li < matches[mi].left)) {
          leftChanges.push(li + 1);
          ops.push({ type: 'removed', left: leftLines[li], leftNum: li + 1 });
          li++;
        } else if (ri < rightLines.length) {
          rightChanges.push(ri + 1);
          ops.push({ type: 'added', right: rightLines[ri], rightNum: ri + 1 });
          ri++;
        }
      }
    }

    const addedCount = ops.filter(function (o) { return o.type === 'added'; }).length;
    const removedCount = ops.filter(function (o) { return o.type === 'removed'; }).length;
    const sameCount = ops.filter(function (o) { return o.type === 'same'; }).length;

    statsEl.style.display = 'block';
    statsEl.innerHTML = `
      <div class="grid gap-4" style="grid-template-columns:repeat(3,1fr);font-size:13px;text-align:center;">
        <div><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#22C55E;margin-right:4px;"></span>Añadidos: <strong style="color:#86EFAC;">${addedCount}</strong></div>
        <div><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#EF4444;margin-right:4px;"></span>Eliminados: <strong style="color:#FCA5A5;">${removedCount}</strong></div>
        <div><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,0.3);margin-right:4px;"></span>Sin cambios: <strong>${sameCount}</strong></div>
      </div>`;

    if (addedCount === 0 && removedCount === 0) {
      outputEl.innerHTML = '<span style="color:#86EFAC;font-size:13px;">Los textos son idénticos.</span>';
      return;
    }

    let html = '<div style="font-family:var(--font-family-mono);font-size:12px;">';

    let leftIdx = 0, rightIdx = 0;
    for (let i = 0; i < ops.length; i++) {
      const op = ops[i];
      if (op.type === 'same') {
        leftIdx++;
        rightIdx++;
        html += '<div style="display:flex;padding:1px 0;"><span style="width:40px;text-align:right;color:rgba(255,255,255,0.25);padding-right:8px;user-select:none;">' + op.leftNum + '</span><span style="width:40px;text-align:right;color:rgba(255,255,255,0.25);padding-right:8px;user-select:none;">' + op.rightNum + '</span><span style="flex:1;padding-left:8px;">  ' + esc(op.left) + '</span></div>';
      } else if (op.type === 'removed') {
        leftIdx++;
        html += '<div style="display:flex;padding:1px 0;background:rgba(239,68,68,0.12);"><span style="width:40px;text-align:right;color:#FCA5A5;padding-right:8px;user-select:none;">' + op.leftNum + '</span><span style="width:40px;padding-right:8px;"></span><span style="flex:1;padding-left:8px;color:#FCA5A5;">- ' + esc(op.left) + '</span></div>';
      } else {
        rightIdx++;
        html += '<div style="display:flex;padding:1px 0;background:rgba(34,197,94,0.12);"><span style="width:40px;padding-right:8px;"></span><span style="width:40px;text-align:right;color:#86EFAC;padding-right:8px;user-select:none;">' + op.rightNum + '</span><span style="flex:1;padding-left:8px;color:#86EFAC;">+ ' + esc(op.right) + '</span></div>';
      }
    }

    html += '</div>';
    outputEl.innerHTML = html;
  }

  compareBtn.addEventListener('click', compare);
  clearBtn.addEventListener('click', function () {
    leftEl.value = '';
    rightEl.value = '';
    statsEl.style.display = 'none';
    outputEl.innerHTML = '<span style="color:var(--color-text-muted);font-size:13px;">Pega textos en ambos campos y haz clic en Comparar.</span>';
  });

  console.log('File Diff Checker initialized');
}