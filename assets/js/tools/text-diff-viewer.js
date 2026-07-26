/**
 * text-diff-viewer.js
 * Compara dos textos y muestra diferencias lado a lado.
 */
export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Text Diff Viewer</h1>
      <p>Compara dos textos y muestra diferencias lado a lado.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="grid gap-4 lg:grid-cols-2 mb-4">
        <div class="form-group">
          <label class="form-label">Texto Original</label>
          <textarea id="tdv-original" class="form-control" rows="10" placeholder="Texto original..." style="font-family:var(--font-family-mono);font-size:13px;">Hola mundo
Este es un ejemplo
de comparación de textos
con varias líneas
para probar el diff</textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Texto Modificado</label>
          <textarea id="tdv-modified" class="form-control" rows="10" placeholder="Texto modificado..." style="font-family:var(--font-family-mono);font-size:13px;">Hola mundo
Este es un ejemplo modificado
de comparación de textos
con varias líneas
y este es nuevo
para probar el diff</textarea>
        </div>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary" id="tdv-compare">Comparar</button>
        <button class="btn btn-secondary" id="tdv-copy">Copiar diff</button>
        <div style="flex:1;"></div>
        <div class="flex gap-2 items-center">
          <label style="font-size:13px;color:var(--color-text-muted);cursor:pointer;">
            <input type="radio" name="tdv-mode" value="side" checked style="margin-right:4px;"> Lado a lado
          </label>
          <label style="font-size:13px;color:var(--color-text-muted);cursor:pointer;">
            <input type="radio" name="tdv-mode" value="unified" style="margin-right:4px;"> Unificado
          </label>
        </div>
      </div>
      <div id="tdv-output" style="min-height:100px;"></div>
    </div>`;

  const originalInput = document.getElementById('tdv-original');
  const modifiedInput = document.getElementById('tdv-modified');
  const compareBtn = document.getElementById('tdv-compare');
  const copyBtn = document.getElementById('tdv-copy');
  const output = document.getElementById('tdv-output');

  if (!compareBtn || !output) return;

  function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function lcs(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] + 1 : Math.max(dp[i-1][j], dp[i][j-1]);
      }
    }
    const result = [];
    let i = m, j = n;
    while (i > 0 && j > 0) {
      if (a[i-1] === b[j-1]) { result.unshift({ type: 'equal', value: a[i-1] }); i--; j--; }
      else if (dp[i-1][j] >= dp[i][j-1]) { result.unshift({ type: 'removed', value: a[i-1] }); i--; }
      else { result.unshift({ type: 'added', value: b[j-1] }); j--; }
    }
    while (i > 0) { result.unshift({ type: 'removed', value: a[i-1] }); i--; }
    while (j > 0) { result.unshift({ type: 'added', value: b[j-1] }); j--; }
    return result;
  }

  function doCompare() {
    const mode = document.querySelector('input[name="tdv-mode"]:checked').value;
    const aLines = originalInput.value.split('\n');
    const bLines = modifiedInput.value.split('\n');
    const diff = lcs(aLines, bLines);

    if (mode === 'side') {
      let leftHtml = '', rightHtml = '';
      let leftNum = 0, rightNum = 0;
      let leftLines = [], rightLines = [];

      for (const item of diff) {
        if (item.type === 'equal') {
          leftNum++; rightNum++;
          leftLines.push({ num: leftNum, text: item.value, cls: '' });
          rightLines.push({ num: rightNum, text: item.value, cls: '' });
        } else if (item.type === 'removed') {
          leftNum++;
          leftLines.push({ num: leftNum, text: item.value, cls: 'removed' });
          rightLines.push({ num: '', text: '', cls: 'empty-removed' });
        } else if (item.type === 'added') {
          rightNum++;
          leftLines.push({ num: '', text: '', cls: 'empty-added' });
          rightLines.push({ num: rightNum, text: item.value, cls: 'added' });
        }
      }

      output.innerHTML = `
        <div style="display:flex;gap:0;border-radius:8px;overflow:hidden;border:1px solid rgba(255,255,255,0.1);">
          <div style="flex:1;overflow:auto;max-height:400px;">
            <div style="padding:6px 12px;background:rgba(239,68,68,0.15);font-size:12px;font-weight:600;color:#FCA5A5;border-bottom:1px solid rgba(255,255,255,0.05);">Original</div>
            ${leftLines.map(l => `<div class="tdv-line ${l.cls}" style="display:flex;font-family:var(--font-family-mono);font-size:12px;border-bottom:1px solid rgba(255,255,255,0.03);"><span style="min-width:36px;padding:4px 8px;text-align:right;color:var(--color-text-muted);background:rgba(0,0,0,0.15);user-select:none;border-right:1px solid rgba(255,255,255,0.05);">${l.num}</span><span style="flex:1;padding:4px 8px;white-space:pre-wrap;">${esc(l.text)}</span></div>`).join('')}
          </div>
          <div style="width:1px;background:rgba(255,255,255,0.1);"></div>
          <div style="flex:1;overflow:auto;max-height:400px;">
            <div style="padding:6px 12px;background:rgba(34,197,94,0.15);font-size:12px;font-weight:600;color:#86EFAC;border-bottom:1px solid rgba(255,255,255,0.05);">Modificado</div>
            ${rightLines.map(l => `<div class="tdv-line ${l.cls}" style="display:flex;font-family:var(--font-family-mono);font-size:12px;border-bottom:1px solid rgba(255,255,255,0.03);"><span style="min-width:36px;padding:4px 8px;text-align:right;color:var(--color-text-muted);background:rgba(0,0,0,0.15);user-select:none;border-right:1px solid rgba(255,255,255,0.05);">${l.num}</span><span style="flex:1;padding:4px 8px;white-space:pre-wrap;">${esc(l.text)}</span></div>`).join('')}
          </div>
        </div>`;
    } else {
      let lines = [];
      let lineNum = 0;

      for (const item of diff) {
        if (item.type === 'equal') {
          lineNum++;
          lines.push({ num: lineNum, text: item.value, cls: '', prefix: ' ' });
        } else if (item.type === 'removed') {
          lineNum++;
          lines.push({ num: lineNum, text: item.value, cls: 'removed', prefix: '-' });
        } else if (item.type === 'added') {
          lines.push({ num: '', text: item.value, cls: 'added', prefix: '+' });
        }
      }

      output.innerHTML = `
        <div style="border-radius:8px;overflow:hidden;border:1px solid rgba(255,255,255,0.1);max-height:400px;overflow:auto;">
          ${lines.map(l => `<div class="tdv-line ${l.cls}" style="display:flex;font-family:var(--font-family-mono);font-size:12px;border-bottom:1px solid rgba(255,255,255,0.03);"><span style="min-width:36px;padding:4px 8px;text-align:right;color:var(--color-text-muted);background:rgba(0,0,0,0.15);user-select:none;border-right:1px solid rgba(255,255,255,0.05);">${l.num}</span><span style="min-width:20px;padding:4px 4px;font-weight:700;color:${l.cls === 'removed' ? '#FCA5A5' : l.cls === 'added' ? '#86EFAC' : 'var(--color-text-muted)'};text-align:center;">${l.prefix}</span><span style="flex:1;padding:4px 8px;white-space:pre-wrap;">${esc(l.text)}</span></div>`).join('')}
        </div>`;
    }

    applyDiffStyles();
  }

  function applyDiffStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .tdv-line.removed { background: rgba(239,68,68,0.1); }
      .tdv-line.added { background: rgba(34,197,94,0.1); }
      .tdv-line.empty-removed { background: rgba(239,68,68,0.03); }
      .tdv-line.empty-added { background: rgba(34,197,94,0.03); }
    `;
    if (!document.getElementById('tdv-styles')) {
      style.id = 'tdv-styles';
      document.head.appendChild(style);
    }
  }

  function getPlainTextDiff() {
    const aLines = originalInput.value.split('\n');
    const bLines = modifiedInput.value.split('\n');
    const diff = lcs(aLines, bLines);
    return diff.map(item => {
      if (item.type === 'equal') return '  ' + item.value;
      if (item.type === 'removed') return '- ' + item.value;
      return '+ ' + item.value;
    }).join('\n');
  }

  compareBtn.addEventListener('click', doCompare);

  if (copyBtn) copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(getPlainTextDiff());
    copyBtn.textContent = '¡Copiado!';
    setTimeout(() => { copyBtn.textContent = 'Copiar diff'; }, 2000);
  });

  document.querySelectorAll('input[name="tdv-mode"]').forEach(radio => {
    radio.addEventListener('change', doCompare);
  });

  doCompare();
  console.log('Text Diff Viewer initialized');
}
