/**
 * xml-to-json.js
 * Convierte XML a JSON de forma bidireccional.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">XML to JSON</h1><p>Convierte XML a JSON y viceversa de forma rápida y sencilla.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:65vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">XML</label>
          <button class="btn btn-sm btn-outline" onclick="document.getElementById('xml-json-input').value='';document.getElementById('xml-json-output').value='';">Limpiar</button>
        </div>
        <textarea id="xml-json-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" placeholder="Pega tu XML aquí..."></textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">JSON</label>
          <button class="btn btn-sm btn-secondary" onclick="xmlJsonCopy()">Copiar</button>
        </div>
        <textarea id="xml-json-output" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
    </div>
    <div class="flex gap-3 mt-4">
      <button class="btn btn-primary" onclick="xmlToJson()">XML → JSON</button>
      <button class="btn btn-outline" onclick="jsonToXml()">JSON → XML</button>
    </div>`;

  window.xmlToJson = () => {
    const raw = document.getElementById('xml-json-input').value.trim();
    if (!raw) return;
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(raw, 'text/xml');
      const error = doc.querySelector('parsererror');
      if (error) throw new Error('XML no válido');
      const result = xmlNodeToObj(doc.documentElement);
      document.getElementById('xml-json-output').value = JSON.stringify(result, null, 2);
    } catch (e) {
      document.getElementById('xml-json-output').value = 'Error: ' + e.message;
    }
  };

  window.jsonToXml = () => {
    const raw = document.getElementById('xml-json-input').value.trim();
    if (!raw) return;
    try {
      const obj = JSON.parse(raw);
      const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' + objToXml(obj);
      document.getElementById('xml-json-output').value = xml;
    } catch (e) {
      document.getElementById('xml-json-output').value = 'Error: ' + e.message;
    }
  };

  window.xmlJsonCopy = async () => {
    const v = document.getElementById('xml-json-output').value;
    if (v) await navigator.clipboard.writeText(v);
  };

  function xmlNodeToObj(node) {
    const obj = {};
    if (node.attributes && node.attributes.length > 0) {
      obj['@attributes'] = {};
      for (let i = 0; i < node.attributes.length; i++) {
        obj['@attributes'][node.attributes[i].name] = node.attributes[i].value;
      }
    }
    if (node.childNodes.length === 1 && node.childNodes[0].nodeType === 3) {
      const text = node.childNodes[0].textContent.trim();
      if (Object.keys(obj).length === 0) return text;
      obj['#text'] = text;
    }
    for (let i = 0; i < node.childNodes.length; i++) {
      const child = node.childNodes[i];
      if (child.nodeType !== 1) continue;
      const childObj = xmlNodeToObj(child);
      if (obj[child.nodeName]) {
        if (!Array.isArray(obj[child.nodeName])) obj[child.nodeName] = [obj[child.nodeName]];
        obj[child.nodeName].push(childObj);
      } else {
        obj[child.nodeName] = childObj;
      }
    }
    return obj;
  }

  function objToXml(obj, indent = 0) {
    let xml = '';
    const tab = '  '.repeat(indent);
    for (const key in obj) {
      if (key === '@attributes' || key === '#text') continue;
      const val = obj[key];
      if (Array.isArray(val)) {
        val.forEach(item => { xml += tab + '<' + key + '>\n' + objToXml(item, indent + 1) + tab + '</' + key + '>\n'; });
      } else if (typeof val === 'object' && val !== null) {
        xml += tab + '<' + key + '>\n' + objToXml(val, indent + 1) + tab + '</' + key + '>\n';
      } else {
        xml += tab + '<' + key + '>' + escapeXml(String(val)) + '</' + key + '>\n';
      }
    }
    return xml;
  }

  function escapeXml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  }
}
