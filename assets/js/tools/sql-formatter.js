/**
 * sql-formatter.js
 * Formatea y beautifica consultas SQL.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">SQL Formatter</h1><p>Formatea y beautifica consultas SQL para mayor legibilidad.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:65vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">SQL de Entrada</label>
          <button class="btn btn-sm btn-outline" onclick="document.getElementById('sqlf-input').value='';document.getElementById('sqlf-output').value='';">Limpiar</button>
        </div>
        <textarea id="sqlf-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" placeholder="SELECT * FROM users WHERE id=1 AND name='test';"></textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">SQL Formateado</label>
          <button class="btn btn-sm btn-secondary" onclick="sqlfCopy()">Copiar</button>
        </div>
        <textarea id="sqlf-output" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
    </div>
    <div class="flex gap-3 mt-4">
      <button class="btn btn-primary" onclick="sqlfFormat()">Formatear</button>
      <button class="btn btn-outline" onclick="sqlfMinify()">Minificar</button>
    </div>`;

  window.sqlfFormat = () => {
    const raw = document.getElementById('sqlf-input').value;
    document.getElementById('sqlf-output').value = formatSQL(raw);
  };

  window.sqlfMinify = () => {
    const raw = document.getElementById('sqlf-input').value;
    document.getElementById('sqlf-output').value = raw.replace(/\s+/g, ' ').trim();
  };

  window.sqlfCopy = async () => {
    const v = document.getElementById('sqlf-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };

  function formatSQL(sql) {
    const keywords = ['SELECT','FROM','WHERE','AND','OR','ON','JOIN','LEFT','RIGHT','INNER','OUTER','CROSS',
      'GROUP BY','ORDER BY','HAVING','LIMIT','OFFSET','INSERT','INTO','VALUES','UPDATE','SET',
      'DELETE','CREATE','TABLE','ALTER','DROP','INDEX','UNION','ALL','DISTINCT','AS','IN',
      'BETWEEN','LIKE','IS','NOT','NULL','EXISTS','CASE','WHEN','THEN','ELSE','END','ASC','DESC',
      'FETCH','NEXT','ROWS','ONLY','FIRST','LAST','WITH','RECURSIVE','INTO','VALUES'];
    let formatted = sql.replace(/\s+/g, ' ').trim();
    const majorKeywords = ['SELECT','FROM','WHERE','GROUP BY','ORDER BY','HAVING','LIMIT','OFFSET',
      'INSERT INTO','VALUES','UPDATE','SET','DELETE FROM','CREATE TABLE','ALTER TABLE','DROP TABLE',
      'JOIN','LEFT JOIN','RIGHT JOIN','INNER JOIN','LEFT OUTER JOIN','RIGHT OUTER JOIN','CROSS JOIN',
      'UNION','UNION ALL','WITH'];

    for (const kw of majorKeywords) {
      const regex = new RegExp('\\b' + kw.replace(' ', '\\s+') + '\\b', 'gi');
      formatted = formatted.replace(regex, '\n' + kw);
    }

    const minorKeywords = ['AND','OR','ON','AS','IN','BETWEEN','LIKE','IS','NOT','NULL','EXISTS',
      'CASE','WHEN','THEN','ELSE','END','ASC','DESC','DISTINCT','FETCH','NEXT','ROWS','ONLY'];
    for (const kw of minorKeywords) {
      const regex = new RegExp('\\b' + kw + '\\b', 'gi');
      formatted = formatted.replace(regex, '\n  ' + kw);
    }

    return formatted.replace(/\n{3,}/g, '\n\n').trim();
  }
}
