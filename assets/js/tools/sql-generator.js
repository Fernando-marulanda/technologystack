/**
 * sql-generator.js
 * Generador de consultas SQL comunes con plantillas.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">SQL Generator</h1><p>Genera consultas SQL comunes a partir de formularios simples.</p></header>
    <div class="glass-panel p-6 max-w-3xl mx-auto">
      <div class="form-group mb-6">
        <label class="form-label">Tipo de Consulta</label>
        <div class="flex flex-wrap gap-2">
          <button class="btn btn-sm btn-primary" onclick="sqlgShow('create')">CREATE TABLE</button>
          <button class="btn btn-sm btn-outline" onclick="sqlgShow('select')">SELECT</button>
          <button class="btn btn-sm btn-outline" onclick="sqlgShow('insert')">INSERT</button>
          <button class="btn btn-sm btn-outline" onclick="sqlgShow('update')">UPDATE</button>
          <button class="btn btn-sm btn-outline" onclick="sqlgShow('delete')">DELETE</button>
        </div>
      </div>
      <div id="sqlg-form"></div>
      <div class="form-group mt-6">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">SQL Generado</label>
          <button class="btn btn-sm btn-secondary" onclick="sqlgCopy()">Copiar</button>
        </div>
        <textarea id="sqlg-output" class="form-control" rows="10" readonly style="font-family:var(--font-family-mono);font-size:13px;background:rgba(0,0,0,0.2);"></textarea>
      </div>
    </div>`;

  const templates = {
    create: `
      <div class="form-group mb-4"><label class="form-label">Nombre de Tabla</label><input type="text" id="sg-table" class="form-control" value="users" placeholder="usuarios"></div>
      <div class="form-group mb-4"><label class="form-label">Columnas (nombre:tipo, separadas por coma)</label><textarea id="sg-cols" class="form-control" rows="3" style="font-family:var(--font-family-mono);font-size:13px;" placeholder="id INT AUTO_INCREMENT, name VARCHAR(100), email VARCHAR(255), created_at TIMESTAMP">id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(255) UNIQUE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP</textarea></div>
      <button class="btn btn-primary" onclick="sqlgGenCreate()">Generar CREATE TABLE</button>`,
    select: `
      <div class="form-group mb-4"><label class="form-label">Columnas</label><input type="text" id="sg-sel-cols" class="form-control" value="*" placeholder="id, name, email"></div>
      <div class="form-group mb-4"><label class="form-label">Tabla</label><input type="text" id="sg-sel-table" class="form-control" value="users"></div>
      <div class="form-group mb-4"><label class="form-label">Condición WHERE (opcional)</label><input type="text" id="sg-sel-where" class="form-control" placeholder="active = 1"></div>
      <div class="form-group mb-4"><label class="form-label">ORDER BY (opcional)</label><input type="text" id="sg-sel-order" class="form-control" placeholder="created_at DESC"></div>
      <div class="form-group mb-4"><label class="form-label">LIMIT (opcional)</label><input type="number" id="sg-sel-limit" class="form-control" placeholder="100"></div>
      <button class="btn btn-primary" onclick="sqlgGenSelect()">Generar SELECT</button>`,
    insert: `
      <div class="form-group mb-4"><label class="form-label">Tabla</label><input type="text" id="sg-ins-table" class="form-control" value="users"></div>
      <div class="form-group mb-4"><label class="form-label">Columnas (separadas por coma)</label><input type="text" id="sg-ins-cols" class="form-control" value="name, email" placeholder="name, email, age"></div>
      <div class="form-group mb-4"><label class="form-label">Valores (separados por coma)</label><input type="text" id="sg-ins-vals" class="form-control" value="'Juan', 'juan@email.com'" placeholder="'Ana', 'ana@email.com', 25"></div>
      <button class="btn btn-primary" onclick="sqlgGenInsert()">Generar INSERT</button>`,
    update: `
      <div class="form-group mb-4"><label class="form-label">Tabla</label><input type="text" id="sg-upd-table" class="form-control" value="users"></div>
      <div class="form-group mb-4"><label class="form-label">SET (col=val, col2=val2)</label><input type="text" id="sg-upd-set" class="form-control" value="name = 'Ana', email = 'ana@email.com'" placeholder="active = 0"></div>
      <div class="form-group mb-4"><label class="form-label">WHERE</label><input type="text" id="sg-upd-where" class="form-control" value="id = 1" placeholder="id = 5"></div>
      <button class="btn btn-primary" onclick="sqlgGenUpdate()">Generar UPDATE</button>`,
    delete: `
      <div class="form-group mb-4"><label class="form-label">Tabla</label><input type="text" id="sg-del-table" class="form-control" value="users"></div>
      <div class="form-group mb-4"><label class="form-label">WHERE</label><input type="text" id="sg-del-where" class="form-control" value="id = 1" placeholder="active = 0"></div>
      <button class="btn btn-primary" onclick="sqlgGenDelete()">Generar DELETE</button>`
  };

  window.sqlgShow = (type) => {
    document.getElementById('sqlg-form').innerHTML = templates[type] || '';
  };

  window.sqlgGenCreate = () => {
    const table = document.getElementById('sg-table').value;
    const cols = document.getElementById('sg-cols').value;
    document.getElementById('sqlg-output').value = `CREATE TABLE ${table} (\n  ${cols.split(',').map(c => c.trim()).join(',\n  ')}\n);`;
  };

  window.sqlgGenSelect = () => {
    const cols = document.getElementById('sg-sel-cols').value || '*';
    const table = document.getElementById('sg-sel-table').value;
    const where = document.getElementById('sg-sel-where').value;
    const order = document.getElementById('sg-sel-order').value;
    const limit = document.getElementById('sg-sel-limit').value;
    let sql = `SELECT ${cols}\nFROM ${table}`;
    if (where) sql += `\nWHERE ${where}`;
    if (order) sql += `\nORDER BY ${order}`;
    if (limit) sql += `\nLIMIT ${limit}`;
    document.getElementById('sqlg-output').value = sql + ';';
  };

  window.sqlgGenInsert = () => {
    const table = document.getElementById('sg-ins-table').value;
    const cols = document.getElementById('sg-ins-cols').value;
    const vals = document.getElementById('sg-ins-vals').value;
    document.getElementById('sqlg-output').value = `INSERT INTO ${table} (${cols})\nVALUES (${vals});`;
  };

  window.sqlgGenUpdate = () => {
    const table = document.getElementById('sg-upd-table').value;
    const set = document.getElementById('sg-upd-set').value;
    const where = document.getElementById('sg-upd-where').value;
    document.getElementById('sqlg-output').value = `UPDATE ${table}\nSET ${set}\nWHERE ${where};`;
  };

  window.sqlgGenDelete = () => {
    const table = document.getElementById('sg-del-table').value;
    const where = document.getElementById('sg-del-where').value;
    document.getElementById('sqlg-output').value = `DELETE FROM ${table}\nWHERE ${where};`;
  };

  window.sqlgCopy = async () => {
    const v = document.getElementById('sqlg-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };

  sqlgShow('create');
}
