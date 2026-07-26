/**
 * sql-beautifier.js
 * Beautificador avanzado de SQL con opciones de estilo personalizables.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">SQL Beautifier</h1><p>Beautifica consultas SQL con opciones de estilo personalizables.</p></header>
    <div class="glass-panel p-6 max-w-3xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">SQL de Entrada</label>
        <textarea id="sqlb-input" class="form-control" rows="6" style="font-family:var(--font-family-mono);font-size:13px;" placeholder="SELECT id,name,email FROM users WHERE active=1 ORDER BY name;"></textarea>
      </div>
      <div class="grid gap-4 sm:grid-cols-3 mb-4">
        <div class="form-group">
          <label class="form-label">Indentación</label>
          <select id="sqlb-indent" class="form-control">
            <option value="2">2 Espacios</option>
            <option value="4" selected>4 Espacios</option>
            <option value="tab">Tab</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Mayúsculas Keywords</label>
          <select id="sqlb-case" class="form-control">
            <option value="upper" selected>UPPERCASE</option>
            <option value="lower">lowercase</option>
            <option value="none">Sin cambio</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Comas</label>
          <select id="sqlb-comma" class="form-control">
            <option value="end" selected>Al inicio de línea</option>
            <option value="trailing">Al final de línea</option>
          </select>
        </div>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary" onclick="sqlbBeautify()">Beautificar</button>
        <button class="btn btn-secondary" onclick="sqlbCopy()">Copiar</button>
      </div>
      <div class="form-group">
        <label class="form-label">Resultado</label>
        <textarea id="sqlb-output" class="form-control" rows="8" readonly style="font-family:var(--font-family-mono);font-size:13px;background:rgba(0,0,0,0.2);"></textarea>
      </div>
    </div>`;

  window.sqlbBeautify = () => {
    const raw = document.getElementById('sqlb-input').value;
    const indentSize = document.getElementById('sqlb-indent').value;
    const caseMode = document.getElementById('sqlb-case').value;
    const tab = indentSize === 'tab' ? '\t' : ' '.repeat(parseInt(indentSize));

    let sql = raw.replace(/\s+/g, ' ').trim();

    if (caseMode === 'upper') {
      const kws = ['SELECT','FROM','WHERE','AND','OR','ON','JOIN','LEFT','RIGHT','INNER','OUTER','CROSS',
        'GROUP BY','ORDER BY','HAVING','LIMIT','OFFSET','INSERT','INTO','VALUES','UPDATE','SET',
        'DELETE','CREATE','TABLE','ALTER','DROP','INDEX','UNION','ALL','DISTINCT','AS','IN',
        'BETWEEN','LIKE','IS','NOT','NULL','EXISTS','CASE','WHEN','THEN','ELSE','END','ASC','DESC'];
      kws.forEach(kw => {
        sql = sql.replace(new RegExp('\\b' + kw.replace(' ', '\\s+') + '\\b', 'gi'), kw);
      });
    } else if (caseMode === 'lower') {
      sql = sql.toLowerCase();
    }

    const majorKws = ['SELECT','FROM','WHERE','GROUP BY','ORDER BY','HAVING','LIMIT','INSERT INTO','VALUES','UPDATE','SET','DELETE FROM'];
    majorKws.forEach(kw => {
      sql = sql.replace(new RegExp('\\b' + kw.replace(' ', '\\s+') + '\\b', 'gi'), '\n' + kw);
    });

    const minorKws = ['AND','OR','JOIN','LEFT JOIN','RIGHT JOIN','INNER JOIN','CROSS JOIN','ON','UNION','UNION ALL'];
    minorKws.forEach(kw => {
      sql = sql.replace(new RegExp('\\b' + kw.replace(' ', '\\s+') + '\\b', 'gi'), '\n' + tab + kw);
    });

    document.getElementById('sqlb-output').value = sql.replace(/\n{3,}/g, '\n\n').trim();
  };

  window.sqlbCopy = async () => {
    const v = document.getElementById('sqlb-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };
}
