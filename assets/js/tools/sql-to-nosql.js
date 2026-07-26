/** sql-to-nosql.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">SQL to NoSQL Converter</h1>
      <p>Convierte consultas SQL a formatos MongoDB y más.</p>
    </header>
    <div class="grid gap-6 lg:grid-cols-2">
      <div class="glass-panel p-6 flex flex-col">
        <div class="flex justify-between mb-2">
          <label class="form-label mb-0">SQL</label>
          <button class="btn btn-sm btn-primary" onclick="convertSQL()">SQL → MongoDB →</button>
        </div>
        <textarea id="sql-input" class="form-control flex-1" rows="16" placeholder="SELECT * FROM usuarios WHERE edad > 18;&#10;&#10;INSERT INTO usuarios (nombre, email) VALUES ('Juan', 'juan@email.com');&#10;&#10;UPDATE usuarios SET nombre = 'Pedro' WHERE id = 1;&#10;&#10;DELETE FROM usuarios WHERE id = 1;" style="font-family:var(--font-family-mono);font-size:12px;"></textarea>
      </div>
      <div class="glass-panel p-6 flex flex-col">
        <div class="flex justify-between mb-2">
          <label class="form-label mb-0">MongoDB</label>
          <div class="flex gap-2">
            <button class="btn btn-sm btn-outline" onclick="copyOutput()">Copiar</button>
          </div>
        </div>
        <pre id="nosql-output" class="code-block-pre flex-1" style="font-size:12px;min-height:300px;max-height:500px;overflow:auto;"></pre>
      </div>
    </div>
    <div class="glass-panel p-6 mt-6">
      <h3 style="font-size:0.9rem;" class="mb-3">REFERENCIA DE CONVERSIONES</h3>
      <div style="font-size:13px;overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;">
          <thead>
            <tr style="border-bottom:1px solid var(--color-border);">
              <th style="padding:8px 12px;text-align:left;color:var(--color-text-muted);">SQL</th>
              <th style="padding:8px 12px;text-align:left;color:var(--color-text-muted);">MongoDB</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom:1px solid var(--color-border);">
              <td style="padding:8px 12px;"><code>SELECT * FROM t</code></td>
              <td style="padding:8px 12px;"><code>db.t.find()</code></td>
            </tr>
            <tr style="border-bottom:1px solid var(--color-border);">
              <td style="padding:8px 12px;"><code>SELECT a, b FROM t</code></td>
              <td style="padding:8px 12px;"><code>db.t.find({}, {a:1, b:1})</code></td>
            </tr>
            <tr style="border-bottom:1px solid var(--color-border);">
              <td style="padding:8px 12px;"><code>WHERE x = 5</code></td>
              <td style="padding:8px 12px;"><code>{x: 5}</code></td>
            </tr>
            <tr style="border-bottom:1px solid var(--color-border);">
              <td style="padding:8px 12px;"><code>WHERE x > 5</code></td>
              <td style="padding:8px 12px;"><code>{x: {$gt: 5}}</code></td>
            </tr>
            <tr style="border-bottom:1px solid var(--color-border);">
              <td style="padding:8px 12px;"><code>WHERE x LIKE '%abc%'</code></td>
              <td style="padding:8px 12px;"><code>{x: /abc/}</code></td>
            </tr>
            <tr style="border-bottom:1px solid var(--color-border);">
              <td style="padding:8px 12px;"><code>INSERT INTO t (...) VALUES (...)</code></td>
              <td style="padding:8px 12px;"><code>db.t.insertOne({...})</code></td>
            </tr>
            <tr style="border-bottom:1px solid var(--color-border);">
              <td style="padding:8px 12px;"><code>UPDATE t SET ... WHERE ...</code></td>
              <td style="padding:8px 12px;"><code>db.t.updateOne({q}, {$set:{...}})</code></td>
            </tr>
            <tr>
              <td style="padding:8px 12px;"><code>DELETE FROM t WHERE ...</code></td>
              <td style="padding:8px 12px;"><code>db.t.deleteOne({...})</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>`;

  function parseSQLValue(val) {
    val = val.trim();
    if (val === 'NULL' || val === 'null') return null;
    if (val === 'TRUE' || val === 'true') return true;
    if (val === 'FALSE' || val === 'false') return false;
    if (/^-?\d+$/.test(val)) return parseInt(val, 10);
    if (/^-?\d+\.\d+$/.test(val)) return parseFloat(val);
    if ((val.startsWith("'") && val.endsWith("'")) || (val.startsWith('"') && val.endsWith('"'))) {
      return val.slice(1, -1);
    }
    return val;
  }

  function extractWhere(whereStr) {
    if (!whereStr || whereStr.trim() === '') return {};
    whereStr = whereStr.trim();

    const conditions = [];
    let current = '';
    let inString = false;
    let stringChar = '';
    let depth = 0;

    for (let i = 0; i < whereStr.length; i++) {
      const ch = whereStr[i];
      if (inString) {
        current += ch;
        if (ch === stringChar) inString = false;
        continue;
      }
      if (ch === "'" || ch === '"') {
        inString = true;
        stringChar = ch;
        current += ch;
        continue;
      }
      if (ch === '(') depth++;
      if (ch === ')') depth--;
      if (depth === 0 && i + 4 <= whereStr.length && whereStr.substring(i, i + 4).toUpperCase() === ' AND') {
        conditions.push(current.trim());
        current = '';
        i += 3;
        continue;
      }
      if (depth === 0 && i + 3 <= whereStr.length && whereStr.substring(i, i + 3).toUpperCase() === ' OR') {
        conditions.push({ or: current.trim() });
        current = '';
        i += 2;
        continue;
      }
      current += ch;
    }
    if (current.trim()) conditions.push(current.trim());

    const result = {};
    conditions.forEach(cond => {
      if (cond.or) return;
      let m;
      if ((m = cond.match(/^(\w+)\s*(>=|<=|!=|<>|>|<|=|LIKE|like|IN|in)\s*(.+)$/i))) {
        const col = m[1];
        const op = m[2];
        let val = m[3].trim();
        if ((op.toUpperCase() === 'IN') && val.startsWith('(') && val.endsWith(')')) {
          val = val.slice(1, -1).split(',').map(v => parseSQLValue(v.trim()));
          result[col] = { $in: val };
        } else {
          val = parseSQLValue(val);
          switch (op) {
            case '=': result[col] = val; break;
            case '!=': case '<>': result[col] = { $ne: val }; break;
            case '>': result[col] = { $gt: val }; break;
            case '>=': result[col] = { $gte: val }; break;
            case '<': result[col] = { $lt: val }; break;
            case '<=': result[col] = { $lte: val }; break;
            case 'LIKE': case 'like':
              const pattern = val.replace(/%/g, '.*');
              result[col] = { $regex: pattern, $options: 'i' };
              break;
            default: result[col] = val;
          }
        }
      }
    });
    return result;
  }

  function parseColumns(colStr) {
    if (colStr.trim() === '*') return null;
    return colStr.split(',').map(c => c.trim().split(/\s+AS\s+/i)[0].trim());
  }

  function parseValues(valStr) {
    const values = [];
    let current = '';
    let inString = false;
    let stringChar = '';
    let depth = 0;
    for (let i = 0; i < valStr.length; i++) {
      const ch = valStr[i];
      if (inString) {
        current += ch;
        if (ch === stringChar) inString = false;
        continue;
      }
      if (ch === "'" || ch === '"') { inString = true; stringChar = ch; current += ch; continue; }
      if (ch === '(') depth++;
      if (ch === ')') depth--;
      if (depth === 0 && ch === ',') {
        values.push(parseSQLValue(current.trim()));
        current = '';
        continue;
      }
      current += ch;
    }
    if (current.trim()) values.push(parseSQLValue(current.trim()));
    return values;
  }

  function parseSetClause(setStr) {
    const updates = {};
    const parts = setStr.split(',');
    parts.forEach(part => {
      const eqIdx = part.indexOf('=');
      if (eqIdx === -1) return;
      const col = part.substring(0, eqIdx).trim();
      const val = parseSQLValue(part.substring(eqIdx + 1).trim());
      updates[col] = val;
    });
    return updates;
  }

  function convertSelect(sql) {
    const m = sql.match(/SELECT\s+([\s\S]+?)\s+FROM\s+(\w+)(?:\s+WHERE\s+([\s\S]+?))?(?:\s+ORDER\s+BY\s+([\w\s,]+?))?(?:\s+LIMIT\s+(\d+))?$/i);
    if (!m) return null;
    const columns = parseColumns(m[1]);
    const collection = m[2];
    const where = m[3] ? extractWhere(m[3]) : {};
    const orderBy = m[4] ? m[4].trim() : null;
    const limit = m[5] ? parseInt(m[5]) : null;

    let filterStr = JSON.stringify(where, null, 2);
    let projectionStr = '';
    if (columns) {
      const proj = {};
      columns.forEach(c => { proj[c] = 1; });
      projectionStr = `, ${JSON.stringify(proj)}`;
    }

    let result = `db.${collection}.find(${filterStr}${projectionStr})`;
    if (orderBy) {
      const sortObj = {};
      orderBy.split(',').forEach(field => {
        const parts = field.trim().split(/\s+/);
        sortObj[parts[0]] = parts[1]?.toUpperCase() === 'DESC' ? -1 : 1;
      });
      result += `\n  .sort(${JSON.stringify(sortObj)})`;
    }
    if (limit) result += `\n  .limit(${limit})`;
    return result;
  }

  function convertInsert(sql) {
    const m = sql.match(/INSERT\s+INTO\s+(\w+)\s*\(([^)]+)\)\s*VALUES\s*\(([^)]+)\)/i);
    if (!m) return null;
    const collection = m[1];
    const columns = m[2].split(',').map(c => c.trim());
    const values = parseValues(m[3]);
    const doc = {};
    columns.forEach((col, i) => { doc[col] = values[i] !== undefined ? values[i] : null; });
    return `db.${collection}.insertOne(${JSON.stringify(doc, null, 2)})`;
  }

  function convertUpdate(sql) {
    const m = sql.match(/UPDATE\s+(\w+)\s+SET\s+([\s\S]+?)\s+WHERE\s+([\s\S]+?)$/i);
    if (!m) return null;
    const collection = m[1];
    const updates = parseSetClause(m[2]);
    const where = extractWhere(m[3]);
    return `db.${collection}.updateOne(\n  ${JSON.stringify(where, null, 2)},\n  { $set: ${JSON.stringify(updates, null, 2)} }\n)`;
  }

  function convertDelete(sql) {
    const m = sql.match(/DELETE\s+FROM\s+(\w+)\s+WHERE\s+([\s\S]+?)$/i);
    if (!m) return null;
    const collection = m[1];
    const where = extractWhere(m[2]);
    return `db.${collection}.deleteOne(${JSON.stringify(where, null, 2)})`;
  }

  function splitStatements(sql) {
    const stmts = [];
    let current = '';
    let inString = false;
    let stringChar = '';
    for (let i = 0; i < sql.length; i++) {
      const ch = sql[i];
      if (inString) {
        current += ch;
        if (ch === stringChar && sql[i - 1] !== '\\') inString = false;
        continue;
      }
      if (ch === "'" || ch === '"') { inString = true; stringChar = ch; current += ch; continue; }
      if (ch === ';') {
        if (current.trim()) stmts.push(current.trim());
        current = '';
        continue;
      }
      current += ch;
    }
    if (current.trim()) stmts.push(current.trim());
    return stmts;
  }

  window.convertSQL = function () {
    const sql = document.getElementById('sql-input').value.trim();
    const output = document.getElementById('nosql-output');
    if (!sql) { output.textContent = '-- Escribe una consulta SQL para convertir --'; return; }

    const stmts = splitStatements(sql);
    const results = [];

    stmts.forEach((stmt, idx) => {
      const upper = stmt.toUpperCase().trim();
      let result = null;

      if (upper.startsWith('SELECT')) result = convertSelect(stmt);
      else if (upper.startsWith('INSERT')) result = convertInsert(stmt);
      else if (upper.startsWith('UPDATE')) result = convertUpdate(stmt);
      else if (upper.startsWith('DELETE')) result = convertDelete(stmt);
      else result = `-- Sentencia SQL no reconocida: ${upper.split(' ')[0]}`;

      if (result) results.push(`// Consulta ${idx + 1}\n${result}`);
    });

    output.textContent = results.join('\n\n') || '-- No se pudieron convertir las sentencias --';
  };

  window.copyOutput = async function () {
    const el = document.getElementById('nosql-output');
    if (el) await navigator.clipboard.writeText(el.textContent);
  };

  console.log('SQL to NoSQL Converter initialized');
}
