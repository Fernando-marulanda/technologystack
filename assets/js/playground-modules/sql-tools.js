/**
 * sql-tools.js
 * SQL Playground: formatear, validar, explicar, keywords, ejemplos.
 */

const SQL_KEYWORDS = ['SELECT','FROM','WHERE','AND','OR','NOT','IN','LIKE','BETWEEN','IS','NULL','INSERT','INTO','VALUES','UPDATE','SET','DELETE','CREATE','TABLE','ALTER','DROP','INDEX','JOIN','INNER','LEFT','RIGHT','OUTER','FULL','CROSS','ON','GROUP','BY','ORDER','ASC','DESC','HAVING','LIMIT','OFFSET','UNION','ALL','DISTINCT','AS','COUNT','SUM','AVG','MIN','MAX','CASE','WHEN','THEN','ELSE','END','EXISTS','ANY','SOME','IN','TOP','FETCH','NEXT','ROWS','ONLY','WITH','RECURSIVE','GRANT','REVOKE','PRIMARY','KEY','FOREIGN','REFERENCES','CONSTRAINT','UNIQUE','CHECK','DEFAULT','AUTO_INCREMENT','VARCHAR','INT','INTEGER','TEXT','BOOLEAN','DATE','TIMESTAMP','FLOAT','DOUBLE','DECIMAL','CHAR','BLOB'];

const SAMPLES = [
  { title: 'SELECT basico', code: 'SELECT id, nombre, email\nFROM usuarios\nWHERE activo = 1\nORDER BY nombre ASC\nLIMIT 10;' },
  { title: 'JOIN completo', code: 'SELECT u.nombre, COUNT(p.id) AS total_posts\nFROM usuarios u\nINNER JOIN posts p ON u.id = p.usuario_id\nINNER JOIN categorias c ON p.categoria_id = c.id\nWHERE u.activo = 1\n  AND p.fecha_publicacion >= \'2025-01-01\'\nGROUP BY u.id, u.nombre\nHAVING COUNT(p.id) > 5\nORDER BY total_posts DESC;' },
  { title: 'INSERT', code: 'INSERT INTO productos (nombre, precio, stock, categoria_id)\nVALUES\n  (\'Laptop\', 999.99, 50, 1),\n  (\'Mouse\', 29.99, 200, 2),\n  (\'Teclado\', 79.99, 150, 2);' },
  { title: 'Subquery', code: 'SELECT nombre, email\nFROM usuarios\nWHERE id IN (\n  SELECT usuario_id\n  FROM pedidos\n  WHERE total > 100\n  GROUP BY usuario_id\n  HAVING COUNT(*) >= 3\n);' },
  { title: 'CTE recursivo', code: 'WITH RECURSIVE jerarquia AS (\n  SELECT id, nombre, jefe_id, 1 AS nivel\n  FROM empleados\n  WHERE jefe_id IS NULL\n  UNION ALL\n  SELECT e.id, e.nombre, e.jefe_id, j.nivel + 1\n  FROM empleados e\n  INNER JOIN jerarquia j ON e.jefe_id = j.id\n)\nSELECT * FROM jerarquia\nORDER BY nivel, nombre;' }
];

export function render(pg, container) {
  container.innerHTML = `
    <header class="mb-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="badge" style="background-color:rgba(139,92,246,0.1);color:#a78bfa;border-color:rgba(139,92,246,0.2);">${pg.category || 'Database'}</span>
      </div>
      <h1 class="text-gradient">${pg.title}</h1>
      <p class="text-muted">${pg.description}</p>
    </header>
    <div class="pg-sql-tools">
      <div class="playground-toolbar">
        <div class="playground-toolbar-left">
          <button class="btn btn-primary btn-sm" id="pg-sql-format">Formatear</button>
          <button class="btn btn-outline btn-sm" id="pg-sql-validate">Validar</button>
          <button class="btn btn-outline btn-sm" id="pg-sql-explain">Explicar</button>
          <button class="btn btn-outline btn-sm" id="pg-sql-upper">Mayusculas</button>
          <button class="btn btn-outline btn-sm" id="pg-sql-lower">Minusculas</button>
        </div>
        <div class="playground-toolbar-right">
          <button class="btn btn-outline btn-sm" id="pg-sql-copy">Copiar</button>
          <button class="btn btn-outline btn-sm" id="pg-sql-download">Descargar</button>
        </div>
      </div>
      <div class="pg-sql-status" id="pg-sql-status"></div>
      <div class="playground-split">
        <div class="playground-editor-pane">
          <div class="playground-pane-header">
            <span>Editor SQL</span>
            <span id="pg-sql-lines" class="text-muted"></span>
          </div>
          <div class="playground-editor-wrapper">
            <div class="playground-line-numbers" id="pg-sql-line-numbers"></div>
            <textarea class="playground-textarea" id="pg-sql-editor" spellcheck="false" placeholder="Escribe tu consulta SQL aqui...">${escapeHtml(pg.defaultCode || '')}</textarea>
          </div>
        </div>
        <div class="playground-result-pane">
          <div class="playground-pane-header">
            <span id="pg-sql-view-label">Resultado</span>
          </div>
          <div class="playground-result-output" id="pg-sql-output"></div>
        </div>
      </div>
      <div class="playground-examples">
        <h4>Ejemplos</h4>
        ${SAMPLES.map(s => `<button class="btn btn-outline btn-sm playground-example-btn" data-code="${encodeURIComponent(s.code)}">${s.title}</button>`).join('')}
      </div>
    </div>
  `;

  const editor = document.getElementById('pg-sql-editor');
  const output = document.getElementById('pg-sql-output');
  const status = document.getElementById('pg-sql-status');
  const lineNumbers = document.getElementById('pg-sql-line-numbers');
  const viewLabel = document.getElementById('pg-sql-view-label');

  function escapeHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function updateLineNumbers() {
    const lines = editor.value.split('\n').length;
    lineNumbers.innerHTML = Array.from({ length: lines }, (_, i) => `<div class="playground-line-number">${i + 1}</div>`).join('');
    document.getElementById('pg-sql-lines').textContent = `${lines} lineas`;
  }

  function formatSql() {
    let sql = editor.value.trim();
    const breaks = ['SELECT','FROM','WHERE','AND','OR','JOIN','INNER JOIN','LEFT JOIN','RIGHT JOIN','FULL JOIN','CROSS JOIN','ON','GROUP BY','ORDER BY','HAVING','LIMIT','OFFSET','UNION','INSERT INTO','VALUES','UPDATE','SET','DELETE FROM','CREATE TABLE','ALTER TABLE','DROP TABLE','WITH'];
    breaks.forEach(kw => {
      const regex = new RegExp(`\\b${kw}\\b`, 'gi');
      sql = sql.replace(regex, '\n' + kw);
    });
    sql = sql.replace(/,\s*/g, ',\n  ').replace(/\n{3,}/g, '\n\n').trim();
    editor.value = sql;
    updateLineNumbers();
    highlightKeywords();
  }

  function validateSql() {
    const sql = editor.value.trim();
    const errors = [];
    const openParens = (sql.match(/\(/g) || []).length;
    const closeParens = (sql.match(/\)/g) || []).length;
    if (openParens !== closeParens) errors.push(`Parentesis desbalanceados: ${openParens} abiertos, ${closeParens} cerrados`);
    const openQuotes = (sql.match(/'/g) || []).length;
    if (openQuotes % 2 !== 0) errors.push('Comillas simples sin cerrar');
    if (!/^\s*(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|WITH|EXPLAIN)\b/i.test(sql)) errors.push('La consulta debe comenzar con una palabra clave SQL valida');
    if (errors.length > 0) {
      status.className = 'pg-sql-status pg-sql-invalid';
      status.textContent = 'Errores: ' + errors.join('; ');
    } else {
      status.className = 'pg-sql-status pg-sql-valid';
      status.textContent = 'SQL valido - No se encontraron errores de sintaxis basica';
    }
    return errors.length === 0;
  }

  function explainSql() {
    const sql = editor.value.trim();
    viewLabel.textContent = 'Explicacion';
    const steps = [];
    const upperSql = sql.toUpperCase().replace(/\s+/g, ' ').trim();

    if (upperSql.startsWith('SELECT')) {
      const colMatch = sql.match(/SELECT\s+(.+?)\s+FROM/is);
      if (colMatch) steps.push(`Columnas: ${colMatch[1].trim()}`);
      const fromMatch = sql.match(/FROM\s+(\w+)/i);
      if (fromMatch) steps.push(`Tabla principal: ${fromMatch[1]}`);
      const joins = sql.match(/(?:INNER|LEFT|RIGHT|FULL|CROSS)\s+JOIN\s+(\w+)/gi);
      if (joins) joins.forEach(j => steps.push(`Join: ${j.trim()}`));
      const whereMatch = sql.match(/WHERE\s+(.+?)(?:GROUP|ORDER|HAVING|LIMIT|$)/is);
      if (whereMatch) steps.push(`Filtro: ${whereMatch[1].trim()}`);
      const groupMatch = sql.match(/GROUP\s+BY\s+(.+?)(?:HAVING|ORDER|LIMIT|$)/is);
      if (groupMatch) steps.push(`Agrupacion: ${groupMatch[1].trim()}`);
      const havingMatch = sql.match(/HAVING\s+(.+?)(?:ORDER|LIMIT|$)/is);
      if (havingMatch) steps.push(`Filtro post-agrupacion: ${havingMatch[1].trim()}`);
      const orderMatch = sql.match(/ORDER\s+BY\s+(.+?)(?:LIMIT|$)/is);
      if (orderMatch) steps.push(`Orden: ${orderMatch[1].trim()}`);
      const limitMatch = sql.match(/LIMIT\s+(\d+)/i);
      if (limitMatch) steps.push(`Limite: ${limitMatch[1]} filas`);
    } else if (upperSql.startsWith('INSERT')) {
      const tableMatch = sql.match(/INTO\s+(\w+)/i);
      if (tableMatch) steps.push(`Insertar en tabla: ${tableMatch[1]}`);
      steps.push('Evaluando valores a insertar...');
    } else if (upperSql.startsWith('UPDATE')) {
      const tableMatch = sql.match(/UPDATE\s+(\w+)/i);
      if (tableMatch) steps.push(`Actualizar tabla: ${tableMatch[1]}`);
      const setMatch = sql.match(/SET\s+(.+?)(?:WHERE|$)/is);
      if (setMatch) steps.push(`Campos a modificar: ${setMatch[1].trim()}`);
    } else if (upperSql.startsWith('DELETE')) {
      const tableMatch = sql.match(/FROM\s+(\w+)/i);
      if (tableMatch) steps.push(`Eliminar de tabla: ${tableMatch[1]}`);
    }

    output.innerHTML = steps.length > 0
      ? steps.map((s, i) => `<div class="pg-sql-explain-step"><span class="pg-sql-step-num">${i + 1}</span> ${escapeHtml(s)}</div>`).join('')
      : '<span class="text-muted">No se pudo analizar la consulta.</span>';
  }

  function highlightKeywords() {
    const sql = editor.value;
    let highlighted = escapeHtml(sql);
    SQL_KEYWORDS.forEach(kw => {
      const regex = new RegExp(`\\b(${kw})\\b`, 'gi');
      highlighted = highlighted.replace(regex, '<span class="pg-sql-kw">$1</span>');
    });
    output.innerHTML = highlighted;
    viewLabel.textContent = 'Highlighted';
  }

  function toUpper() { editor.value = editor.value.replace(/\b\w+\b/g, w => SQL_KEYWORDS.includes(w.toUpperCase()) ? w.toUpperCase() : w); updateLineNumbers(); highlightKeywords(); }
  function toLower() { editor.value = editor.value.replace(/\b\w+\b/g, w => SQL_KEYWORDS.includes(w.toUpperCase()) ? w.toLowerCase() : w); updateLineNumbers(); highlightKeywords(); }

  document.getElementById('pg-sql-format').addEventListener('click', () => { formatSql(); highlightKeywords(); });
  document.getElementById('pg-sql-validate').addEventListener('click', validateSql);
  document.getElementById('pg-sql-explain').addEventListener('click', explainSql);
  document.getElementById('pg-sql-upper').addEventListener('click', toUpper);
  document.getElementById('pg-sql-lower').addEventListener('click', toLower);
  document.getElementById('pg-sql-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(editor.value); if (window.showToast) window.showToast('SQL copiado', 'success'); } catch {}
  });
  document.getElementById('pg-sql-download').addEventListener('click', () => {
    const blob = new Blob([editor.value], { type: 'text/plain' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'query.sql'; a.click();
  });

  editor.addEventListener('input', () => { updateLineNumbers(); try { localStorage.setItem(`pg-${pg.slug}`, editor.value); } catch {} });
  editor.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); highlightKeywords(); }
    if (e.key === 'Tab') { e.preventDefault(); const s = editor.selectionStart; editor.value = editor.value.substring(0, s) + '  ' + editor.value.substring(editor.selectionEnd); editor.selectionStart = editor.selectionEnd = s + 2; updateLineNumbers(); }
  });

  container.querySelectorAll('.playground-example-btn').forEach(btn => {
    btn.addEventListener('click', () => { editor.value = decodeURIComponent(btn.dataset.code); updateLineNumbers(); highlightKeywords(); try { localStorage.setItem(`pg-${pg.slug}`, editor.value); } catch {} });
  });

  const saved = localStorage.getItem(`pg-${pg.slug}`);
  if (saved) editor.value = saved;
  updateLineNumbers();
  highlightKeywords();
}
