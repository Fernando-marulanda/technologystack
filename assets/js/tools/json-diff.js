/** json-diff.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient mb-2">JSON Diff</h1>
      <p class="mb-0">Compara dos objetos JSON y resalta las diferencias.</p>
    </header>
    <div class="glass-panel p-6">
      <div class="grid gap-4 lg:grid-cols-2 mb-4">
        <div class="form-group">
          <label class="form-label">JSON Izquierdo</label>
          <textarea id="json-diff-a" class="form-control" rows="10" style="font-family:var(--font-family-mono);font-size:13px;" placeholder='{"nombre": "Ana", "edad": 30}'></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">JSON Derecho</label>
          <textarea id="json-diff-b" class="form-control" rows="10" style="font-family:var(--font-family-mono);font-size:13px;" placeholder='{"nombre": "Ana", "edad": 25}'></textarea>
        </div>
      </div>
      <button id="btn-compare" class="btn btn-primary w-full mb-4 ripple">Comparar</button>
      <div id="diff-result" class="glass-panel p-4" style="font-family:var(--font-family-mono);font-size:13px;min-height:60px;white-space:pre-wrap;"></div>
    </div>`;

  const inputA = document.getElementById('json-diff-a');
  const inputB = document.getElementById('json-diff-b');
  const btnCompare = document.getElementById('btn-compare');
  const result = document.getElementById('diff-result');

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function flatten(obj, prefix) {
    const result = {};
    for (const key in obj) {
      const path = prefix ? prefix + '.' + key : key;
      if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
        Object.assign(result, flatten(obj[key], path));
      } else if (Array.isArray(obj[key])) {
        obj[key].forEach((item, idx) => {
          const arrPath = path + '[' + idx + ']';
          if (typeof item === 'object' && item !== null) {
            Object.assign(result, flatten(item, arrPath));
          } else {
            result[arrPath] = item;
          }
        });
      } else {
        result[path] = obj[key];
      }
    }
    return result;
  }

  function compare(a, b) {
    const flatA = flatten(a, '');
    const flatB = flatten(b, '');
    const allKeys = new Set([...Object.keys(flatA), ...Object.keys(flatB)]);
    const added = [];
    const removed = [];
    const changed = [];
    const unchanged = [];

    for (const key of allKeys) {
      const inA = key in flatA;
      const inB = key in flatB;
      if (inA && !inB) {
        removed.push({ path: key, value: flatA[key] });
      } else if (!inA && inB) {
        added.push({ path: key, value: flatB[key] });
      } else if (JSON.stringify(flatA[key]) !== JSON.stringify(flatB[key])) {
        changed.push({ path: key, oldVal: flatA[key], newVal: flatB[key] });
      } else {
        unchanged.push({ path: key, value: flatA[key] });
      }
    }
    return { added, removed, changed, unchanged };
  }

  if (btnCompare) btnCompare.addEventListener('click', () => {
    const rawA = inputA.value.trim();
    const rawB = inputB.value.trim();
    if (!rawA || !rawB) {
      result.innerHTML = '<span style="color:var(--color-text-muted);">Ambos campos son requeridos.</span>';
      return;
    }
    let objA, objB;
    try { objA = JSON.parse(rawA); } catch (e) {
      result.innerHTML = '<span style="color:#FCA5A5;">Error en JSON izquierdo: ' + esc(e.message) + '</span>';
      return;
    }
    try { objB = JSON.parse(rawB); } catch (e) {
      result.innerHTML = '<span style="color:#FCA5A5;">Error en JSON derecho: ' + esc(e.message) + '</span>';
      return;
    }

    const diff = compare(objA, objB);
    let html = '';
    if (diff.added.length === 0 && diff.removed.length === 0 && diff.changed.length === 0) {
      html = '<span style="color:#86EFAC;">Los JSON son idénticos.</span>';
    } else {
      if (diff.removed.length) {
        html += '<div style="margin-bottom:8px;"><strong style="color:#FCA5A5;">Eliminados (' + diff.removed.length + '):</strong></div>';
        diff.removed.forEach(d => {
          html += '<div style="background:rgba(239,68,68,0.12);color:#FCA5A5;padding:2px 8px;margin:2px 0;">- <strong>' + esc(d.path) + '</strong>: ' + esc(JSON.stringify(d.value)) + '</div>';
        });
      }
      if (diff.added.length) {
        html += '<div style="margin:8px 0;"><strong style="color:#86EFAC;">Añadidos (' + diff.added.length + '):</strong></div>';
        diff.added.forEach(d => {
          html += '<div style="background:rgba(34,197,94,0.12);color:#86EFAC;padding:2px 8px;margin:2px 0;">+ <strong>' + esc(d.path) + '</strong>: ' + esc(JSON.stringify(d.value)) + '</div>';
        });
      }
      if (diff.changed.length) {
        html += '<div style="margin:8px 0;"><strong style="color:#FBBF24;">Modificados (' + diff.changed.length + '):</strong></div>';
        diff.changed.forEach(d => {
          html += '<div style="background:rgba(251,191,36,0.12);color:#FBBF24;padding:2px 8px;margin:2px 0;">~ <strong>' + esc(d.path) + '</strong>: ' + esc(JSON.stringify(d.oldVal)) + ' → ' + esc(JSON.stringify(d.newVal)) + '</div>';
        });
      }
    }
    result.innerHTML = html;
  });

  console.log('JSON Diff initialized');
}
