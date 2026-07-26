/**
 * code-beautifier.js
 * Formatea y embellece código en múltiples lenguajes.
 */
export function init() {
  const app = document.getElementById('tool-app');
  if (!app) return;

  app.innerHTML = `
    <header class="mb-8">
      <h1 class="text-gradient">Code Beautifier</h1>
      <p>Formatea y embellece código en múltiples lenguajes.</p>
    </header>
    <div class="glass-panel p-6 max-w-3xl mx-auto">
      <div class="grid gap-4 sm:grid-cols-2 mb-6">
        <div class="form-group">
          <label class="form-label">Lenguaje</label>
          <select id="cb-lang" class="form-control form-control-sans">
            <option value="javascript">JavaScript</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
            <option value="json">JSON</option>
            <option value="sql">SQL</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Tamaño de indentación</label>
          <select id="cb-indent" class="form-control form-control-sans">
            <option value="2" selected>2 espacios</option>
            <option value="4">4 espacios</option>
            <option value="tab">Tabulación</option>
          </select>
        </div>
      </div>
      <div class="form-group mb-4">
        <label class="form-label">Código de entrada</label>
        <textarea id="cb-input" class="form-control" rows="14" placeholder="Pega tu código aquí..." style="font-family:var(--font-family-mono);font-size:13px;">function hello(){if(true){console.log("hola");for(var i=0;i<10;i++){console.log(i)}}}</textarea>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary" id="cb-format">Formatear</button>
        <button class="btn btn-secondary" id="cb-copy">Copiar</button>
        <button class="btn btn-outline" id="cb-clear">Limpiar</button>
      </div>
      <div class="form-group">
        <label class="form-label">Resultado</label>
        <div id="cb-output" class="glass-panel p-4" style="font-family:var(--font-family-mono);font-size:13px;min-height:200px;white-space:pre-wrap;overflow:auto;background:rgba(0,0,0,0.2);border-radius:8px;line-height:1.6;tab-size:2;"></div>
      </div>
    </div>`;

  const input = document.getElementById('cb-input');
  const output = document.getElementById('cb-output');
  const langSelect = document.getElementById('cb-lang');
  const indentSelect = document.getElementById('cb-indent');
  const formatBtn = document.getElementById('cb-format');
  const copyBtn = document.getElementById('cb-copy');
  const clearBtn = document.getElementById('cb-clear');

  if (!input || !output || !formatBtn) return;

  function getIndent() {
    const val = indentSelect.value;
    return val === 'tab' ? '\t' : ' '.repeat(parseInt(val));
  }

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function formatJS(code, ind) {
    let result = '';
    let depth = 0;
    let inStr = false;
    let strChar = '';
    let inSingleLineComment = false;
    let inMultiLineComment = false;

    code = code.replace(/\s+$/g, '');

    for (let i = 0; i < code.length; i++) {
      const ch = code[i];
      const next = code[i + 1];

      if (inSingleLineComment) {
        result += ch;
        if (ch === '\n') inSingleLineComment = false;
        continue;
      }
      if (inMultiLineComment) {
        result += ch;
        if (ch === '*' && next === '/') { result += '/'; i++; inMultiLineComment = false; }
        continue;
      }
      if (inStr) {
        result += ch;
        if (ch === '\\') { if (next) { result += next; i++; } continue; }
        if (ch === strChar) inStr = false;
        continue;
      }

      if (ch === '/' && next === '/') { inSingleLineComment = true; result += ch; continue; }
      if (ch === '/' && next === '*') { inMultiLineComment = true; result += ch; continue; }
      if (ch === '"' || ch === "'" || ch === '`') { inStr = true; strChar = ch; result += ch; continue; }

      if (ch === '{') {
        result += ' {\n';
        depth++;
        result += ind.repeat(depth);
        while (code[i + 1] === ' ' || code[i + 1] === '\t' || code[i + 1] === '\n') i++;
        continue;
      }
      if (ch === '}') {
        if (depth > 0) depth--;
        result = result.replace(/\s+$/, '');
        result += '\n' + ind.repeat(depth) + '}';
        while (code[i + 1] === ' ' || code[i + 1] === ';' || code[i + 1] === '\n') i++;
        result += '\n' + ind.repeat(depth);
        continue;
      }
      if (ch === ';') {
        result += ';\n' + ind.repeat(depth);
        while (code[i + 1] === ' ') i++;
        continue;
      }
      if (ch === ',') {
        result += ',\n' + ind.repeat(depth);
        while (code[i + 1] === ' ') i++;
        continue;
      }
      result += ch;
    }
    return result.replace(/^\s+|\s+$/g, '').replace(/\n\s*\n\s*\n/g, '\n\n');
  }

  function formatCSS(code, ind) {
    let result = '';
    let depth = 0;
    let inStr = false;
    let strChar = '';

    code = code.replace(/\s+$/g, '');

    for (let i = 0; i < code.length; i++) {
      const ch = code[i];

      if (inStr) {
        result += ch;
        if (ch === strChar) inStr = false;
        continue;
      }
      if (ch === '"' || ch === "'") { inStr = true; strChar = ch; result += ch; continue; }

      if (ch === '{') {
        result = result.replace(/\s+$/, '');
        result += ' {\n';
        depth++;
        result += ind.repeat(depth);
        while (code[i + 1] === ' ' || code[i + 1] === '\t' || code[i + 1] === '\n') i++;
        continue;
      }
      if (ch === '}') {
        if (depth > 0) depth--;
        result = result.replace(/\s+$/, '');
        result += '\n' + ind.repeat(depth) + '}\n\n';
        while (code[i + 1] === ' ' || code[i + 1] === '\n') i++;
        continue;
      }
      if (ch === ';' && depth > 0) {
        result += ';\n' + ind.repeat(depth);
        while (code[i + 1] === ' ') i++;
        continue;
      }
      result += ch;
    }
    return result.replace(/^\s+|\s+$/g, '').replace(/\n\s*\n\s*\n/g, '\n\n');
  }

  function formatHTML(code, ind) {
    const selfClosing = ['br','hr','img','input','meta','link','area','base','col','embed','source','track','wbr'];
    let result = '';
    let depth = 0;
    let inTag = false;
    let inStr = false;
    let strChar = '';
    let tagBuffer = '';
    let i = 0;

    code = code.replace(/>\s+</g, '><').replace(/\s+$/g, '');

    function processTag(tag) {
      const m = tag.match(/^<\/?(\w+)([^>]*)\/?>$/);
      if (!m) return tag;
      const [, name, attrs] = m;
      const isClosing = tag.startsWith('</');
      const isSelf = tag.endsWith('/>') || selfClosing.includes(name.toLowerCase());
      if (isClosing) depth = Math.max(0, depth - 1);
      let out = ind.repeat(depth) + tag;
      if (!isClosing && !isSelf) depth++;
      return out;
    }

    const tokens = code.replace(/>\s*\n\s*</g, '><').split(/(<[^>]+>)/);
    const lines = [];
    for (const token of tokens) {
      if (!token.trim()) continue;
      if (token.startsWith('<')) {
        lines.push(processTag(token.trim()));
      } else {
        const text = token.trim();
        if (text) lines.push(ind.repeat(depth) + text);
      }
    }
    return lines.join('\n');
  }

  function formatJSON(code, ind) {
    try {
      const obj = JSON.parse(code);
      return JSON.stringify(obj, null, ind === '\t' ? '\t' : parseInt(ind) || 2);
    } catch (e) {
      let result = code;
      try {
        result = JSON.stringify(JSON.parse(code), null, ind === '\t' ? '\t' : parseInt(ind) || 2);
      } catch (e2) {
        result = '/* Error de parsing JSON: ' + e2.message + ' */\n' + code;
      }
      return result;
    }
  }

  function formatSQL(code, ind) {
    const keywords = ['SELECT','FROM','WHERE','AND','OR','JOIN','LEFT','RIGHT','INNER','OUTER','ON','GROUP BY','ORDER BY','HAVING','LIMIT','OFFSET','INSERT','INTO','VALUES','UPDATE','SET','DELETE','CREATE','TABLE','ALTER','DROP','INDEX','AS','DISTINCT','IN','NOT','NULL','IS','BETWEEN','LIKE','EXISTS','CASE','WHEN','THEN','ELSE','END','UNION','ALL','SELECT DISTINCT'];
    let result = code.replace(/\s+/g, ' ').trim();
    const upper = result.toUpperCase();

    let depth = 0;
    const formatted = [];
    const mainKeywords = ['SELECT','FROM','WHERE','AND','OR','JOIN','LEFT JOIN','RIGHT JOIN','INNER JOIN','OUTER JOIN','ON','GROUP BY','ORDER BY','HAVING','LIMIT','VALUES','SET','INSERT INTO','UPDATE'];

    let current = result;
    for (const kw of mainKeywords.sort((a, b) => b.length - a.length)) {
      const regex = new RegExp('\\b' + kw.replace(/ /g, '\\s+') + '\\b', 'gi');
      current = current.replace(regex, '\n§KW§' + kw);
    }

    const lines = current.split('\n').filter(l => l.trim());
    let indentDepth = 0;
    for (let line of lines) {
      line = line.replace(/§KW§/g, '').trim();
      if (!line) continue;
      const upperLine = line.toUpperCase().trim();
      if (upperLine.startsWith('FROM') || upperLine.startsWith('WHERE') || upperLine.startsWith('AND') ||
          upperLine.startsWith('OR') || upperLine.startsWith('JOIN') || upperLine.startsWith('LEFT') ||
          upperLine.startsWith('RIGHT') || upperLine.startsWith('GROUP') || upperLine.startsWith('ORDER') ||
          upperLine.startsWith('HAVING') || upperLine.startsWith('ON') || upperLine.startsWith('VALUES') ||
          upperLine.startsWith('SET') || upperLine.startsWith('LIMIT')) {
        indentDepth = 1;
        formatted.push(ind + line);
      } else if (upperLine.startsWith('SELECT')) {
        indentDepth = 1;
        formatted.push(line);
      } else {
        formatted.push(ind.repeat(Math.max(1, indentDepth)) + line);
      }
    }
    return formatted.join('\n');
  }

  function highlightSyntax(code, lang) {
    let html = esc(code);
    if (lang === 'javascript') {
      html = html.replace(/\b(function|const|let|var|if|else|for|while|do|return|new|this|class|extends|import|export|from|default|try|catch|throw|async|await|switch|case|break|continue|typeof|instanceof|null|undefined|true|false)\b/g, '<span style="color:#C792EA;">$1</span>');
      html = html.replace(/(&#39;[^&#39;]*&#39;|&quot;[^&quot;]*&quot;|`[^`]*`)/g, '<span style="color:#C3E88D;">$1</span>');
      html = html.replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#F78C6C;">$1</span>');
      html = html.replace(/(\/\/.*$)/gm, '<span style="color:#546E7A;">$1</span>');
    } else if (lang === 'css') {
      html = html.replace(/\b(color|background|margin|padding|border|display|font|width|height|position|top|left|right|bottom|flex|grid|transform|transition|animation|opacity|overflow|z-index)\b/g, '<span style="color:#C792EA;">$1</span>');
      html = html.replace(/([\.\#][\w-]+)/g, '<span style="color:#FFCB6B;">$1</span>');
      html = html.replace(/(:\s*)([^;{}]+)(;)/g, '$1<span style="color:#C3E88D;">$2</span>$3');
      html = html.replace(/(\/\*.*?\*\/)/gs, '<span style="color:#546E7A;">$1</span>');
    } else if (lang === 'json') {
      html = html.replace(/(&quot;[^&quot;]*&quot;)\s*:/g, '<span style="color:#C792EA;">$1</span>:');
      html = html.replace(/:\s*(&quot;[^&quot;]*&quot;)/g, ': <span style="color:#C3E88D;">$1</span>');
      html = html.replace(/:\s*(\d+\.?\d*)/g, ': <span style="color:#F78C6C;">$1</span>');
      html = html.replace(/:\s*(true|false|null)/g, ': <span style="color:#FF5370;">$1</span>');
    } else if (lang === 'sql') {
      html = html.replace(/\b(SELECT|FROM|WHERE|AND|OR|JOIN|LEFT|RIGHT|INNER|ON|GROUP BY|ORDER BY|HAVING|LIMIT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|ALTER|DROP|AS|DISTINCT|IN|NOT|NULL|IS|BETWEEN|LIKE|EXISTS|CASE|WHEN|THEN|ELSE|END|UNION|ALL)\b/gi, '<span style="color:#C792EA;">$1</span>');
      html = html.replace(/(&#39;[^&#39;]*&#39;|&quot;[^&quot;]*&quot;)/g, '<span style="color:#C3E88D;">$1</span>');
      html = html.replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#F78C6C;">$1</span>');
    }
    return html;
  }

  function doFormat() {
    const lang = langSelect.value;
    const raw = input.value;
    const ind = getIndent();
    let formatted = raw;

    try {
      if (lang === 'javascript') formatted = formatJS(raw, ind);
      else if (lang === 'css') formatted = formatCSS(raw, ind);
      else if (lang === 'html') formatted = formatHTML(raw, ind);
      else if (lang === 'json') formatted = formatJSON(raw, ind);
      else if (lang === 'sql') formatted = formatSQL(raw, ind);
    } catch (e) {
      formatted = '/* Error al formatear: ' + e.message + ' */\n' + raw;
    }

    output.innerHTML = highlightSyntax(formatted, lang);
    output.dataset.raw = formatted;
  }

  formatBtn.addEventListener('click', doFormat);

  copyBtn.addEventListener('click', () => {
    const text = output.dataset.raw || output.textContent;
    navigator.clipboard.writeText(text);
    copyBtn.textContent = '¡Copiado!';
    setTimeout(() => { copyBtn.textContent = 'Copiar'; }, 2000);
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    output.innerHTML = '';
    output.dataset.raw = '';
  });

  doFormat();
  console.log('Code Beautifier initialized');
}
