/** json-schema-validator.js */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">JSON Schema Validator</h1>
      <p>Valida JSON contra un esquema definido.</p>
    </header>
    <div class="grid gap-6 lg:grid-cols-2 mb-6">
      <div class="glass-panel p-6 flex flex-col">
        <label class="form-label mb-2">Datos JSON</label>
        <textarea id="jsv-data" class="form-control flex-1" rows="14" placeholder='{
  "nombre": "Juan",
  "edad": 30,
  "email": "juan@ejemplo.com"
}' style="font-family:var(--font-family-mono);font-size:12px;"></textarea>
      </div>
      <div class="glass-panel p-6 flex flex-col">
        <label class="form-label mb-2">Esquema JSON</label>
        <textarea id="jsv-schema" class="form-control flex-1" rows="14" placeholder='{
  "type": "object",
  "required": ["nombre", "email"],
  "properties": {
    "nombre": { "type": "string", "minLength": 2 },
    "edad": { "type": "number", "minimum": 0, "maximum": 150 },
    "email": { "type": "string", "pattern": "^[^@]+@[^@]+$" }
  }
}' style="font-family:var(--font-family-mono);font-size:12px;"></textarea>
      </div>
    </div>
    <div class="flex gap-4 mb-6">
      <button class="btn btn-primary" onclick="validateSchema()">Validar</button>
      <button class="btn btn-outline" onclick="loadSample()">Cargar Ejemplo</button>
    </div>
    <div id="jsv-result" class="glass-panel p-6" style="display:none;"></div>`;

  function validateAgainstSchema(data, schema, path) {
    const errors = [];
    path = path || 'root';

    if (schema.type) {
      const types = Array.isArray(schema.type) ? schema.type : [schema.type];
      let actualType;
      if (data === null) actualType = 'null';
      else if (Array.isArray(data)) actualType = 'array';
      else actualType = typeof data;

      if (!types.includes(actualType)) {
        errors.push({ path, message: `Se esperaba tipo "${types.join(' | ')}" pero se encontró "${actualType}".` });
        return errors;
      }
    }

    if (schema.type === 'string' || (Array.isArray(schema.type) && schema.type.includes('string'))) {
      if (typeof data === 'string') {
        if (schema.minLength !== undefined && data.length < schema.minLength)
          errors.push({ path, message: `Longitud mínima: ${schema.minLength}. Actual: ${data.length}.` });
        if (schema.maxLength !== undefined && data.length > schema.maxLength)
          errors.push({ path, message: `Longitud máxima: ${schema.maxLength}. Actual: ${data.length}.` });
        if (schema.pattern) {
          try {
            if (!new RegExp(schema.pattern).test(data))
              errors.push({ path, message: `No coincide con el patrón: ${schema.pattern}` });
          } catch (e) { /* regex inválido en schema */ }
        }
        if (schema.enum && !schema.enum.includes(data))
          errors.push({ path, message: `Valor no permitido. Permitidos: ${schema.enum.join(', ')}` });
      }
    }

    if (schema.type === 'number' || schema.type === 'integer' || (Array.isArray(schema.type) && (schema.type.includes('number') || schema.type.includes('integer')))) {
      if (typeof data === 'number') {
        if (schema.type === 'integer' && !Number.isInteger(data))
          errors.push({ path, message: `Se esperaba un número entero.` });
        if (schema.minimum !== undefined && data < schema.minimum)
          errors.push({ path, message: `Valor mínimo: ${schema.minimum}. Actual: ${data}.` });
        if (schema.maximum !== undefined && data > schema.maximum)
          errors.push({ path, message: `Valor máximo: ${schema.maximum}. Actual: ${data}.` });
        if (schema.exclusiveMinimum !== undefined && data <= schema.exclusiveMinimum)
          errors.push({ path, message: `Debe ser mayor a: ${schema.exclusiveMinimum}. Actual: ${data}.` });
        if (schema.exclusiveMaximum !== undefined && data >= schema.exclusiveMaximum)
          errors.push({ path, message: `Debe ser menor a: ${schema.exclusiveMaximum}. Actual: ${data}.` });
        if (schema.multipleOf !== undefined && data % schema.multipleOf !== 0)
          errors.push({ path, message: `Debe ser múltiplo de: ${schema.multipleOf}.` });
      }
    }

    if (schema.type === 'boolean' && typeof data !== 'boolean')
      errors.push({ path, message: `Se esperaba un booleano.` });

    if (schema.type === 'null' && data !== null)
      errors.push({ path, message: `Se esperaba null.` });

    if (schema.type === 'array' || (Array.isArray(schema.type) && schema.type.includes('array'))) {
      if (Array.isArray(data)) {
        if (schema.minItems !== undefined && data.length < schema.minItems)
          errors.push({ path, message: `Mínimo de elementos: ${schema.minItems}. Actual: ${data.length}.` });
        if (schema.maxItems !== undefined && data.length > schema.maxItems)
          errors.push({ path, message: `Máximo de elementos: ${schema.maxItems}. Actual: ${data.length}.` });
        if (schema.uniqueItems) {
          const seen = new Set();
          data.forEach((item, i) => {
            const s = JSON.stringify(item);
            if (seen.has(s)) errors.push({ path: `${path}[${i}]`, message: `Elemento duplicado (uniqueItems).` });
            seen.add(s);
          });
        }
        if (schema.items) {
          data.forEach((item, i) => {
            errors.push(...validateAgainstSchema(item, schema.items, `${path}[${i}]`));
          });
        }
      }
    }

    if (schema.type === 'object' || (Array.isArray(schema.type) && schema.type.includes('object'))) {
      if (typeof data === 'object' && data !== null && !Array.isArray(data)) {
        if (schema.required) {
          schema.required.forEach(req => {
            if (!(req in data)) errors.push({ path, message: `Campo requerido faltante: "${req}".` });
          });
        }
        if (schema.properties) {
          Object.keys(data).forEach(key => {
            if (schema.properties[key]) {
              errors.push(...validateAgainstSchema(data[key], schema.properties[key], `${path}.${key}`));
            }
          });
        }
        if (schema.minProperties !== undefined && Object.keys(data).length < schema.minProperties)
          errors.push({ path, message: `Mínimo de propiedades: ${schema.minProperties}. Actual: ${Object.keys(data).length}.` });
        if (schema.maxProperties !== undefined && Object.keys(data).length > schema.maxProperties)
          errors.push({ path, message: `Máximo de propiedades: ${schema.maxProperties}. Actual: ${Object.keys(data).length}.` });
      }
    }

    if (schema.enum && !schema.enum.includes(JSON.parse(JSON.stringify(data))))
      errors.push({ path, message: `Valor no permitido. Permitidos: ${JSON.stringify(schema.enum)}` });

    if (schema.const !== undefined && JSON.stringify(data) !== JSON.stringify(schema.const))
      errors.push({ path, message: `Valor constante requerido: ${JSON.stringify(schema.const)}` });

    return errors;
  }

  window.validateSchema = function () {
    const dataStr = document.getElementById('jsv-data').value.trim();
    const schemaStr = document.getElementById('jsv-schema').value.trim();
    const resultEl = document.getElementById('jsv-result');

    if (!dataStr || !schemaStr) {
      resultEl.innerHTML = '<p style="color:var(--color-text-muted);">Ingresa datos JSON y un esquema para validar.</p>';
      resultEl.style.display = 'block';
      return;
    }

    let data, schema;
    try { data = JSON.parse(dataStr); } catch (e) {
      resultEl.innerHTML = `<div style="color:var(--color-error);font-size:1.1rem;">✕ JSON de datos inválido</div><p style="margin-top:8px;color:#A1A1AA;">${e.message}</p>`;
      resultEl.style.display = 'block';
      return;
    }
    try { schema = JSON.parse(schemaStr); } catch (e) {
      resultEl.innerHTML = `<div style="color:var(--color-error);font-size:1.1rem;">✕ JSON del esquema inválido</div><p style="margin-top:8px;color:#A1A1AA;">${e.message}</p>`;
      resultEl.style.display = 'block';
      return;
    }

    const errors = validateAgainstSchema(data, schema, 'root');

    if (errors.length === 0) {
      resultEl.innerHTML = `
        <div style="font-size:1.5rem;color:var(--color-secondary);margin-bottom:8px;">✓ Válido</div>
        <p style="color:var(--color-text-muted);">Los datos cumplen con el esquema definido.</p>
        <div class="glass-panel p-4 mt-4" style="font-size:13px;">
          <strong>Resumen del esquema:</strong>
          <ul style="margin:8px 0 0 20px;line-height:1.8;">
            <li>Tipo: ${schema.type || 'no especificado'}</li>
            ${schema.required ? `<li>Campos requeridos: ${schema.required.join(', ')}</li>` : ''}
            ${schema.properties ? `<li>Propiedades definidas: ${Object.keys(schema.properties).join(', ')}</li>` : ''}
          </ul>
        </div>`;
    } else {
      resultEl.innerHTML = `
        <div style="font-size:1.5rem;color:var(--color-error);margin-bottom:8px;">✕ Inválido — ${errors.length} error(es)</div>
        <div class="glass-panel p-4 mt-4">
          ${errors.map(err => `
            <div style="padding:6px 0;border-bottom:1px solid var(--color-border);font-size:13px;">
              <code style="background:rgba(239,68,68,0.15);color:#FCA5A5;padding:2px 6px;border-radius:4px;margin-right:8px;">${err.path}</code>
              <span>${err.message}</span>
            </div>
          `).join('')}
        </div>`;
    }
    resultEl.style.display = 'block';
  };

  window.loadSample = function () {
    document.getElementById('jsv-data').value = JSON.stringify({
      nombre: "María García",
      edad: 28,
      email: "maria@ejemplo.com",
      activa: true,
      tags: ["admin", "editor"],
      direccion: { ciudad: "Madrid", codigo: "28001" }
    }, null, 2);

    document.getElementById('jsv-schema').value = JSON.stringify({
      type: "object",
      required: ["nombre", "email"],
      properties: {
        nombre: { type: "string", minLength: 2, maxLength: 100 },
        edad: { type: "number", minimum: 0, maximum: 150 },
        email: { type: "string", pattern: "^[^@]+@[^@]+\\.[a-zA-Z]{2,}$" },
        activa: { type: "boolean" },
        tags: { type: "array", items: { type: "string" }, minItems: 1, uniqueItems: true },
        direccion: {
          type: "object",
          required: ["ciudad"],
          properties: {
            ciudad: { type: "string" },
            codigo: { type: "string", pattern: "^\\d{5}$" }
          }
        }
      }
    }, null, 2);
  };

  console.log('JSON Schema Validator initialized');
}
