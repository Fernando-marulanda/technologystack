/** json-to-typescript.js */
export function init() {
  let useInterface = true;
  let useExport = false;

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">JSON to TypeScript</h1><p>Genera interfaces TypeScript desde datos JSON.</p></header>
    <div class="glass-panel p-6 max-w-4xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">JSON de entrada</label>
        <textarea id="jts-input" class="form-control" rows="12" style="font-family:var(--font-family-mono);font-size:13px;" oninput="jtsConvert()" placeholder='{\n  "name": "Juan",\n  "age": 30,\n  "active": true,\n  "tags": ["dev", "admin"],\n  "address": {\n    "street": "Main St",\n    "city": "CDMX"\n  }\n}'>{
  "name": "Juan",
  "age": 30,
  "active": true,
  "tags": ["dev", "admin"],
  "address": {
    "street": "Main St",
    "city": "CDMX"
  }
}</textarea>
      </div>

      <div class="flex flex-wrap gap-3 mb-4 items-center">
        <div class="form-group mb-0">
          <label class="form-label" style="margin-bottom:4px;">Tipo de salida</label>
          <div class="flex gap-2">
            <button id="jts-btn-interface" class="btn btn-sm btn-primary" onclick="jtsSetMode('interface')">interface</button>
            <button id="jts-btn-type" class="btn btn-sm btn-outline" onclick="jtsSetMode('type')">type</button>
          </div>
        </div>
        <div class="form-group mb-0">
          <label class="form-label" style="margin-bottom:4px;">Incluir export</label>
          <div class="flex gap-2">
            <button id="jts-btn-export-yes" class="btn btn-sm btn-outline" onclick="jtsToggleExport(true)">Sí</button>
            <button id="jts-btn-export-no" class="btn btn-sm btn-primary" onclick="jtsToggleExport(false)">No</button>
          </div>
        </div>
        <div class="form-group mb-0">
          <label class="form-label" style="margin-bottom:4px;">Nombre raíz</label>
          <input id="jts-root-name" class="form-control" value="RootObject" style="width:160px;font-size:13px;" oninput="jtsConvert()">
        </div>
        <button class="btn btn-secondary" onclick="jtsCopy()">Copiar</button>
      </div>

      <div class="code-block-wrapper">
        <div class="code-block-header">
          <span class="code-block-desc">TypeScript Generado</span>
          <button class="code-block-btn-copy" onclick="jtsCopy()">Copiar</button>
        </div>
        <pre class="code-block-pre"><code id="jts-output" class="code-block-code"></code></pre>
      </div>
    </div>`;

  console.log('JSON to TypeScript initialized');

  window.jtsSetMode = function(mode) {
    useInterface = mode === 'interface';
    document.getElementById('jts-btn-interface').className = useInterface ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-outline';
    document.getElementById('jts-btn-type').className = !useInterface ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-outline';
    jtsConvert();
  };

  window.jtsToggleExport = function(val) {
    useExport = val;
    document.getElementById('jts-btn-export-yes').className = useExport ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-outline';
    document.getElementById('jts-btn-export-no').className = !useExport ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-outline';
    jtsConvert();
  };

  window.jtsConvert = function() {
    const input = document.getElementById('jts-input').value.trim();
    const output = document.getElementById('jts-output');
    const rootName = document.getElementById('jts-root-name').value || 'RootObject';

    if (!input) {
      output.textContent = '// Ingresa JSON para generar TypeScript';
      return;
    }

    try {
      const json = JSON.parse(input);
      const lines = [];
      const interfaces = [];

      if (typeof json === 'object' && json !== null && !Array.isArray(json)) {
        jtsProcessObject(json, rootName, interfaces);
      } else if (Array.isArray(json) && json.length > 0) {
        const first = json[0];
        if (typeof first === 'object' && first !== null) {
          jtsProcessObject(first, rootName, interfaces);
          interfaces.push({ name: rootName + '[]', content: interfaces[0].content });
        }
      }

      const exportStr = useExport ? 'export ' : '';

      if (interfaces.length) {
        const seen = new Set();
        interfaces.forEach(iface => {
          if (!seen.has(iface.name)) {
            seen.add(iface.name);
            if (useInterface) {
              lines.push(`${exportStr}interface ${iface.name} {`);
            } else {
              lines.push(`${exportStr}type ${iface.name} = {`);
            }
            lines.push(iface.content);
            if (useInterface) {
              lines.push('}');
            } else {
              lines.push('};');
            }
            lines.push('');
          }
        });
      }

      if (Array.isArray(json)) {
        lines.push(`${exportStr}type ${rootName} = ${rootName}Item[];`);
      }

      output.textContent = lines.join('\n').trim() || '// No se pudo generar TypeScript';
    } catch (e) {
      output.textContent = `// Error al parsear JSON:\n// ${e.message}`;
    }
  };

  function jtsProcessObject(obj, name, interfaces) {
    const lines = [];
    const subInterfaces = [];

    Object.entries(obj).forEach(([key, value]) => {
      const safeName = jtsSafeName(key);
      const tsType = jtsGetType(key, value, subInterfaces);
      lines.push(`  ${safeName}: ${tsType};`);
    });

    subInterfaces.forEach(sub => interfaces.push(sub));
    interfaces.push({ name, content: lines.join('\n') });
  }

  function jtsGetType(key, value, subInterfaces) {
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    if (typeof value === 'string') return 'string';
    if (typeof value === 'number') return Number.isInteger(value) ? 'number' : 'number';
    if (typeof value === 'boolean') return 'boolean';

    if (Array.isArray(value)) {
      if (value.length === 0) return 'any[]';
      const first = value[0];
      if (typeof first === 'object' && first !== null && !Array.isArray(first)) {
        const subName = jtsCapitalize(key) + 'Item';
        jtsProcessObject(first, subName, subInterfaces);
        return `${subName}[]`;
      }
      const itemType = jtsGetType(key, first, subInterfaces);
      return `${itemType}[]`;
    }

    if (typeof value === 'object') {
      const subName = jtsCapitalize(key);
      jtsProcessObject(value, subName, subInterfaces);
      return subName;
    }

    return 'any';
  }

  function jtsSafeName(name) {
    if (/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(name)) return name;
    return `"${name}"`;
  }

  function jtsCapitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  window.jtsCopy = function() {
    const text = document.getElementById('jts-output').textContent;
    if (text) navigator.clipboard.writeText(text);
  };

  jtsConvert();
}
