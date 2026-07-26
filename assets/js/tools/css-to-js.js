/**
 * css-to-js.js
 * Convierte estilos CSS a objetos JavaScript o React inline styles.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">CSS to JavaScript Converter</h1><p>Convierte estilos CSS a objetos JavaScript o React inline.</p></header>
    <div class="grid gap-6 lg:grid-cols-2" style="height:65vh;">
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">CSS de Entrada</label>
          <button id="css-js-clear" class="btn btn-sm btn-outline" style="border:none;">Limpiar</button>
        </div>
        <textarea id="css-js-input" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;" placeholder="Pega tu CSS aquí...&#10;Ejemplo:&#10;.mi-clase {&#10;  font-size: 16px;&#10;  background-color: red;&#10;  text-align: center;&#10;}"></textarea>
      </div>
      <div class="glass-panel p-4 flex flex-col">
        <div class="flex justify-between items-center mb-2">
          <label class="form-label mb-0">Resultado</label>
          <button id="css-js-copy" class="btn btn-sm btn-secondary">Copiar</button>
        </div>
        <textarea id="css-js-output" class="form-control flex-1" style="font-family:var(--font-family-mono);font-size:13px;resize:none;background:rgba(0,0,0,0.2);" readonly></textarea>
      </div>
    </div>
    <div class="flex gap-3 mt-4 items-center flex-wrap">
      <button id="css-js-run" class="btn btn-primary">Convertir</button>
      <select id="css-js-format" class="form-control" style="width:auto;padding:6px 12px;font-size:13px;">
        <option value="js-object">Objeto JavaScript</option>
        <option value="react-inline">React Inline Styles</option>
        <option value="css-in-js">CSS-in-JS Template</option>
      </select>
      <span id="css-js-status" class="text-sm" style="color:var(--color-text-muted);margin-left:auto;"></span>
    </div>`;

  const propMap = {
    'background-color': 'backgroundColor', 'background-size': 'backgroundSize',
    'background-position': 'backgroundPosition', 'background-image': 'backgroundImage',
    'border-color': 'borderColor', 'border-width': 'borderWidth',
    'border-style': 'borderStyle', 'border-radius': 'borderRadius',
    'border-left': 'borderLeft', 'border-right': 'borderRight',
    'border-top': 'borderTop', 'border-bottom': 'borderBottom',
    'font-size': 'fontSize', 'font-family': 'fontFamily',
    'font-weight': 'fontWeight', 'font-style': 'fontStyle',
    'line-height': 'lineHeight', 'letter-spacing': 'letterSpacing',
    'text-align': 'textAlign', 'text-decoration': 'textDecoration',
    'text-transform': 'textTransform', 'text-shadow': 'textShadow',
    'margin-left': 'marginLeft', 'margin-right': 'marginRight',
    'margin-top': 'marginTop', 'margin-bottom': 'marginBottom',
    'padding-left': 'paddingLeft', 'padding-right': 'paddingRight',
    'padding-top': 'paddingTop', 'padding-bottom': 'paddingBottom',
    'max-width': 'maxWidth', 'max-height': 'maxHeight',
    'min-width': 'minWidth', 'min-height': 'minHeight',
    'grid-template-columns': 'gridTemplateColumns',
    'grid-template-rows': 'gridTemplateRows',
    'grid-gap': 'gridGap', 'grid-column': 'gridColumn',
    'align-items': 'alignItems', 'align-self': 'alignSelf',
    'justify-content': 'justifyContent', 'justify-items': 'justifyItems',
    'flex-direction': 'flexDirection', 'flex-wrap': 'flexWrap',
    'flex-grow': 'flexGrow', 'flex-shrink': 'flexShrink',
    'flex-basis': 'flexBasis', 'order': 'order',
    'z-index': 'zIndex', 'opacity': 'opacity',
    'box-shadow': 'boxShadow', 'box-sizing': 'boxSizing',
    'pointer-events': 'pointerEvents', 'user-select': 'userSelect',
    'object-fit': 'objectFit', 'overflow-x': 'overflowX',
    'overflow-y': 'overflowY', 'white-space': 'whiteSpace',
    'word-break': 'wordBreak', 'clip-path': 'clipPath',
    'backdrop-filter': 'backdropFilter', 'mix-blend-mode': 'mixBlendMode',
  };

  const unitlessProps = ['zIndex', 'opacity', 'order', 'flexGrow', 'flexShrink', 'lineHeight'];

  function toCamel(prop) {
    return propMap[prop] || prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  }

  function parseCSSBlock(css) {
    const rules = {};
    const ruleRegex = /([.#]?[\w\-\s,.:>+~\[\]="'*]+)\s*\{([^}]+)\}/g;
    let match;
    while ((match = ruleRegex.exec(css)) !== null) {
      const body = match[2].trim();
      const props = {};
      body.split(';').forEach(line => {
        const [prop, ...valParts] = line.split(':');
        if (prop && valParts.length) {
          props[prop.trim()] = valParts.join(':').trim();
        }
      });
      if (Object.keys(props).length) rules[match[1].trim()] = props;
    }
    return rules;
  }

  function formatValue(prop, value) {
    if (unitlessProps.includes(prop)) return value.replace(/px$/, '');
    if (/^rgba?\(/.test(value) || /^hsla?\(/.test(value)) return `'${value}'`;
    if (/^-?\d+(\.\d+)?px$/.test(value)) {
      return value.replace(/px$/, '');
    }
    if (/^['"]/.test(value)) return value;
    if (/^-?\d+(\.\d+)?%$/.test(value)) return `'${value}'`;
    if (/^-?\d+(\.\d+)?(rem|em|vh|vw|vmin|vmax|ch|ex|s|ms|deg|fr)$/.test(value)) return `'${value}'`;
    return `'${value}'`;
  }

  function generateJSObject(rules) {
    let out = 'const styles = {\n';
    const entries = Object.entries(rules);
    entries.forEach(([selector, props], i) => {
      const key = selector.replace(/^\./, '').replace(/^[#]/, '').replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
      out += `  ${key}: {\n`;
      Object.entries(props).forEach(([p, v]) => {
        const camel = toCamel(p);
        out += `    ${camel}: ${formatValue(camel, v)},\n`;
      });
      out += `  }${i < entries.length - 1 ? ',' : ''}\n`;
    });
    out += '};';
    return out;
  }

  function generateReactInline(rules) {
    let out = '';
    const entries = Object.entries(rules);
    if (entries.length === 1) {
      const [, props] = entries[0];
      out += 'const styles = {\n';
      Object.entries(props).forEach(([p, v]) => {
        const camel = toCamel(p);
        out += `  ${camel}: ${formatValue(camel, v)},\n`;
      });
      out += '};\n\n// Uso: <div style={styles}>';
    } else {
      entries.forEach(([selector, props]) => {
        const name = selector.replace(/^\./, '').replace(/^[#]/, '').replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
        out += `const ${name}Styles = {\n`;
        Object.entries(props).forEach(([p, v]) => {
          const camel = toCamel(p);
          out += `  ${camel}: ${formatValue(camel, v)},\n`;
        });
        out += '};\n\n';
      });
    }
    return out.trim();
  }

  function generateCSSinJS(rules) {
    let out = 'import styled from \'styled-components\';\n\n';
    Object.entries(rules).forEach(([selector, props]) => {
      const tag = selector.startsWith('.') ? 'div' : selector.startsWith('#') ? 'div' : 'div';
      const clean = selector.replace(/^\./, '').replace(/^[#]/, '');
      out += `const ${clean.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '')} = styled.${tag}\`\n`;
      Object.entries(props).forEach(([p, v]) => {
        out += `  ${p}: ${v};\n`;
      });
      out += '`;\n\n';
    });
    return out.trim();
  }

  document.getElementById('css-js-run').addEventListener('click', () => {
    const raw = document.getElementById('css-js-input').value.trim();
    const status = document.getElementById('css-js-status');
    const output = document.getElementById('css-js-output');
    if (!raw) { output.value = ''; status.textContent = ''; return; }
    try {
      const rules = parseCSSBlock(raw);
      if (Object.keys(rules).length === 0) {
        output.value = '// No se encontraron reglas CSS válidas.';
        status.textContent = '';
        return;
      }
      const format = document.getElementById('css-js-format').value;
      if (format === 'js-object') output.value = generateJSObject(rules);
      else if (format === 'react-inline') output.value = generateReactInline(rules);
      else output.value = generateCSSinJS(rules);
      status.textContent = `${Object.keys(rules).length} regla(s) convertida(s)`;
    } catch (e) {
      output.value = `Error: ${e.message}`;
      status.textContent = '';
    }
  });

  document.getElementById('css-js-clear').addEventListener('click', () => {
    document.getElementById('css-js-input').value = '';
    document.getElementById('css-js-output').value = '';
    document.getElementById('css-js-status').textContent = '';
  });

  document.getElementById('css-js-copy').addEventListener('click', async () => {
    const v = document.getElementById('css-js-output').value;
    if (v) await navigator.clipboard.writeText(v);
  });

  console.log('CSS to JavaScript Converter initialized');
}
