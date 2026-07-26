/**
 * syntax-highlight.js
 * Shared syntax highlighting engine for all playgrounds.
 * Provides highlightCode() and a highlighted editor overlay system.
 */

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
const esc = s => s.replace(/[&<>]/g, c => ESC[c]);

const SYNTAX_RULES = {
  javascript: [
    { r: /\/\/.*$/gm, c: 'syn-comment' },
    { r: /\/\*[\s\S]*?\*\//g, c: 'syn-comment' },
    { r: /`(?:[^`\\]|\\.)*`/g, c: 'syn-string' },
    { r: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, c: 'syn-string' },
    { r: /\b(?:const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|delete|typeof|instanceof|in|of|class|extends|super|import|export|from|default|try|catch|finally|throw|async|await|yield|static|get|set|this|true|false|null|undefined|void)\b/g, c: 'syn-keyword' },
    { r: /\b(?:console|document|window|Math|Array|Object|String|Number|Boolean|Promise|RegExp|Map|Set|Date|Error|JSON|parseInt|parseFloat|fetch|setTimeout|setInterval|clearTimeout|clearInterval)\b/g, c: 'syn-builtin' },
    { r: /\b\d+\.?\d*(?:[eE][+-]?\d+)?\b/g, c: 'syn-number' },
    { r: /=>|[+\-*/%]=?|={1,3}|!==?|<=?|>=?|&&|\|\||[!~^&|?:]/g, c: 'syn-operator' },
    { r: /\b([a-zA-Z_$][\w$]*)\s*(?=\()/g, c: 'syn-func' },
  ],
  typescript: [
    { r: /\/\/.*$/gm, c: 'syn-comment' },
    { r: /\/\*[\s\S]*?\*\//g, c: 'syn-comment' },
    { r: /`(?:[^`\\]|\\.)*`/g, c: 'syn-string' },
    { r: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, c: 'syn-string' },
    { r: /\b(?:const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|delete|typeof|instanceof|in|of|class|extends|super|import|export|from|default|try|catch|finally|throw|async|await|yield|static|get|set|this|true|false|null|undefined|void|interface|type|enum|namespace|module|declare|readonly|abstract|implements|private|protected|public|override|satisfies|keyof|infer|is|asserts|unique|symbol|bigint|never|unknown|any|as)\b/g, c: 'syn-keyword' },
    { r: /\b(?:console|document|window|Math|Array|Object|String|Number|Boolean|Promise|RegExp|Map|Set|Date|Error|JSON|parseInt|parseFloat|fetch|setTimeout|setInterval|clearTimeout|clearInterval|Partial|Required|Readonly|Pick|Omit|Record|Exclude|Extract|NonNullable|ReturnType|Parameters|ConstructorParameters|InstanceType)\b/g, c: 'syn-builtin' },
    { r: /\b\d+\.?\d*(?:[eE][+-]?\d+)?\b/g, c: 'syn-number' },
    { r: /=>|[+\-*/%]=?|={1,3}|!==?|<=?|>=?|&&|\|\||[!~^&|?:]/g, c: 'syn-operator' },
    { r: /\b([a-zA-Z_$][\w$]*)\s*(?=\()/g, c: 'syn-func' },
  ],
  python: [
    { r: /#.*$/gm, c: 'syn-comment' },
    { r: /"""[\s\S]*?"""|'''[\s\S]*?'''/g, c: 'syn-string' },
    { r: /f"(?:[^"\\]|\\.)*"|f'(?:[^'\\]|\\.)*'/g, c: 'syn-string' },
    { r: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, c: 'syn-string' },
    { r: /\b(?:def|class|return|if|elif|else|for|while|break|continue|pass|import|from|as|try|except|finally|raise|with|yield|lambda|global|nonlocal|assert|del|in|not|and|or|is|True|False|None|self|async|await|print)\b/g, c: 'syn-keyword' },
    { r: /\b(?:int|float|str|bool|list|dict|tuple|set|type|len|range|enumerate|zip|map|filter|sorted|reversed|isinstance|hasattr|getattr|setattr|super|property|staticmethod|classmethod|open|input)\b/g, c: 'syn-builtin' },
    { r: /\b(?:print|__init__|__str__|__repr__|__name__|__main__)\b/g, c: 'syn-builtin' },
    { r: /\b\d+\.?\d*(?:[eE][+-]?\d+)?j?\b/g, c: 'syn-number' },
    { r: /[+\-*/%]=?|={1,2}|!==?|<=?|>=?|[!~&|^:]/g, c: 'syn-operator' },
    { r: /\b([a-zA-Z_][\w]*)\s*(?=\()/g, c: 'syn-func' },
    { r: /@\w+/g, c: 'syn-decorator' },
  ],
  php: [
    { r: /\/\/.*$|#.*$/gm, c: 'syn-comment' },
    { r: /\/\*[\s\S]*?\*\//g, c: 'syn-comment' },
    { r: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, c: 'syn-string' },
    { r: /\b(?:function|return|if|else|elseif|for|foreach|while|do|switch|case|break|continue|new|class|extends|implements|interface|trait|abstract|final|static|public|protected|private|readonly|const|var|echo|print|die|exit|include|require|require_once|include_once|try|catch|finally|throw|match|fn|yield|as|instanceof|insteadof|list|array|clone|global|unset|isset|empty|null|true|false|self|parent)\b/g, c: 'syn-keyword' },
    { r: /\b(?:string|int|float|bool|array|callable|object|iterable|void|never|mixed|self|parent|null|false|true)\b/g, c: 'syn-type' },
    { r: /\$[a-zA-Z_]\w*/g, c: 'syn-variable' },
    { r: /\b\d+\.?\d*\b/g, c: 'syn-number' },
    { r: /[+\-*/%]=?|={1,3}|!==?|<=?|>=?|&&|\|\||->|::|\?\.|\?\?/g, c: 'syn-operator' },
    { r: /\b([a-zA-Z_][\w]*)\s*(?=\()/g, c: 'syn-func' },
  ],
  bash: [
    { r: /#.*$/gm, c: 'syn-comment' },
    { r: /"(?:[^"\\]|\\.)*"/g, c: 'syn-string' },
    { r: /'[^']*'/g, c: 'syn-string' },
    { r: /\$\{[^}]+\}|\$[a-zA-Z_]\w*|\$[?!@#$0-9]/g, c: 'syn-variable' },
    { r: /\b(?:if|then|else|elif|fi|for|while|do|done|case|esac|function|return|exit|local|export|source|alias|unalias|declare|typeset|readonly|unset|shift|eval|exec|set|trap|wait|jobs|fg|bg|kill|cd|pwd|echo|printf|read|test|let|select|time|until)\b/g, c: 'syn-keyword' },
    { r: /\b(?:true|false|null)\b/g, c: 'syn-number' },
    { r: /\b\d+\b/g, c: 'syn-number' },
    { r: /\|\||&&|;|\||>>?|<<?|<|>|\$/g, c: 'syn-operator' },
  ],
  powershell: [
    { r: /#.*$/gm, c: 'syn-comment' },
    { r: /<#[\s\S]*?#>/g, c: 'syn-comment' },
    { r: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, c: 'syn-string' },
    { r: /\$[a-zA-Z_]\w*/g, c: 'syn-variable' },
    { r: /\b(?:function|param|begin|process|end|dynamicparam|return|if|else|elseif|switch|for|foreach|while|do|until|break|continue|try|catch|finally|throw|trap|using|class|enum|namespace|import|module|export|new|get|set|remove|add|clear|write|read|invoke|select|where|sort|group|measure|foreach|where|sort|group|measure|format|out|export-csv|convertto|convertfrom|import-csv|start|stop|restart|test|compare|join|split|push|pop|select|foreach|where|sort)\b/gi, c: 'syn-keyword' },
    { r: /\b(?:Write-Host|Write-Output|Get-Process|Get-ChildItem|Get-Content|Set-Content|Out-Null|Out-Host|ForEach-Object|Where-Object|Sort-Object|Select-Object|Measure-Object|Group-Object|Format-Table|Format-List|Format-Wide|Export-Csv|Import-Csv|ConvertTo-Json|ConvertFrom-Json|Invoke-RestMethod|Invoke-WebRequest|Start-Process|Stop-Process|Get-Date|Set-Date)\b/gi, c: 'syn-builtin' },
    { r: /\b\d+\.?\d*\b/g, c: 'syn-number' },
    { r: /\b(?:\$true|\$false|\$null|\$args|\$input|\$PSBoundParameters|\$PSScriptRoot|\$PSCommandPath|\$MyInvocation)\b/g, c: 'syn-builtin' },
    { r: /[+\-*/%]=?|={1,3}|<=?|>=?|!|\band\b|\bor\b|\bnot\b|\blike\b|\bmatch\b/g, c: 'syn-operator' },
  ],
  html: [
    { r: /<!--[\s\S]*?-->/g, c: 'syn-comment' },
    { r: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, c: 'syn-string' },
    { r: /&\w+;|&#\d+;|&#x[0-9a-fA-F]+;/g, c: 'syn-entity' },
    { r: /<\/?([a-zA-Z][\w-]*)/g, c: 'syn-tag' },
    { r: /\b([a-zA-Z-]+)(?==)/g, c: 'syn-attr' },
  ],
  xml: null,
  svg: null,
  css: [
    { r: /\/\*[\s\S]*?\*\//g, c: 'syn-comment' },
    { r: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, c: 'syn-string' },
    { r: /#[0-9a-fA-F]{3,8}\b/g, c: 'syn-number' },
    { r: /\b(?:@import|@media|@keyframes|@font-face|@supports|@charset|@namespace|@page|@layer)\b/g, c: 'syn-keyword' },
    { r: /\b(?:!important)\b/g, c: 'syn-keyword' },
    { r: /[.#][\w-]+/g, c: 'syn-selector' },
    { r: /:\s*:(?:first-child|last-child|nth-child|before|after|hover|focus|active|visited|link|not|has|is|where|empty|disabled|checked|enabled|root|scope|host|any|defined|placeholder|selection|first-line|first-letter|marker|backdrop|file)\b/g, c: 'syn-pseudo' },
    { r: /:\w+[\w-]*/g, c: 'syn-property' },
    { r: /\b(?:inherit|initial|unset|revert|none|auto|normal|bold|italic|solid|dashed|dotted|hidden|visible|absolute|relative|fixed|sticky|flex|grid|block|inline|inline-block|inline-flex|inline-grid|center|left|right|top|bottom|pointer|default)\b/g, c: 'syn-number' },
    { r: /\b\d+\.?\d*(?:px|em|rem|%|vh|vw|vmin|vmax|deg|rad|turn|s|ms|fr|ch|ex|pt|cm|mm|in)?\b/g, c: 'syn-number' },
    { r: /\b[\w-]+(?=\s*:)/g, c: 'syn-property' },
    { r: /\b[a-zA-Z_][\w-]*\s*(?=\()/g, c: 'syn-func' },
    { r: /[+\-*/]=?|:/g, c: 'syn-operator' },
  ],
  json: [
    { r: /"(?:[^"\\]|\\.)*"\s*(?=:)/g, c: 'syn-key' },
    { r: /"(?:[^"\\]|\\.)*"/g, c: 'syn-string' },
    { r: /\b(?:true|false)\b/g, c: 'syn-keyword' },
    { r: /\bnull\b/g, c: 'syn-null' },
    { r: /-?\b\d+\.?\d*(?:[eE][+-]?\d+)?\b/g, c: 'syn-number' },
    { r: /[{}[\],:]/g, c: 'syn-bracket' },
  ],
  yaml: [
    { r: /#.*$/gm, c: 'syn-comment' },
    { r: /\b(?:true|false|yes|no|on|off|null|~)\b/gi, c: 'syn-keyword' },
    { r: /^[\w][\w .-]*(?=:)/gm, c: 'syn-key' },
    { r: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, c: 'syn-string' },
    { r: /\b\d+\.?\d*\b/g, c: 'syn-number' },
    { r: /\b\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}(?::\d{2})?)?\b/g, c: 'syn-number' },
    { r: /[&*][\w]+/g, c: 'syn-variable' },
    { r: /[|>+-](?=\s|$)/g, c: 'syn-operator' },
  ],
  sql: [
    { r: /--.*$/gm, c: 'syn-comment' },
    { r: /\/\*[\s\S]*?\*\//g, c: 'syn-comment' },
    { r: /'(?:[^'\\]|\\.)*'/g, c: 'syn-string' },
    { r: /\b(?:SELECT|FROM|WHERE|AND|OR|NOT|IN|ON|AS|IS|NULL|BETWEEN|LIKE|EXISTS|ANY|ALL|SOME|JOIN|INNER|LEFT|RIGHT|FULL|OUTER|CROSS|ON|USING|GROUP|BY|HAVING|ORDER|ASC|DESC|LIMIT|OFFSET|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|ALTER|DROP|INDEX|VIEW|TRIGGER|FUNCTION|PROCEDURE|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|CHECK|DEFAULT|CONSTRAINT|ADD|COLUMN|IF|ELSE|WHEN|THEN|CASE|END|UNION|ALL|INTERSECT|EXCEPT|WITH|RECURSIVE|DISTINCT|AS|TOP|FETCH|NEXT|ROWS|ONLY|FIRST|LAST|COUNT|SUM|AVG|MIN|MAX|COALESCE|NULLIF|CAST|CONVERT|SUBSTRING|TRIM|UPPER|LOWER|LEN|LENGTH|REPLACE|CONCAT|ROUND|FLOOR|CEILING|ABS|NOW|GETDATE|DATEADD|DATEDIFF|DATEPART|YEAR|MONTH|DAY|HOUR|MINUTE|SECOND|ROW_NUMBER|RANK|DENSE_RANK|NTILE|LAG|LEAD|FIRST_VALUE|LAST_VALUE|OVER|PARTITION|WINDOW|REPLACE|GRANT|REVOKE|COMMIT|ROLLBACK|SAVEPOINT|TRANSACTION|BEGIN|DECLARE|SET|EXEC|EXECUTE|PRINT|RETURN|RAISERROR|THROW|TRY|CATCH|OPEN|CLOSE|DEALLOCATE|PREPARE|FETCH|CURSOR|GLOBAL|LOCAL|SCROLL|INSENSITIVE|FOR|READ|ONLY|WRITE|OPTIMISTIC|FAST_FORWARD|STATIC|KEYSET|DYNAMIC|BULK|CONTINUE|GOTO|WAITFOR|SHUTDOWN)\b/gi, c: 'syn-keyword' },
    { r: /\b\d+\.?\d*\b/g, c: 'syn-number' },
    { r: /[+\-*/%=<>!&|^~]|<>/g, c: 'syn-operator' },
    { r: /\b([a-zA-Z_][\w]*)\s*(?=\()/gi, c: 'syn-func' },
  ],
  toml: [
    { r: /#.*$/gm, c: 'syn-comment' },
    { r: /\[\[?[^\]]+\]?\]/g, c: 'syn-section' },
    { r: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, c: 'syn-string' },
    { r: /\b(?:true|false)\b/g, c: 'syn-keyword' },
    { r: /\b\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})?)?\b/g, c: 'syn-number' },
    { r: /\b\d+\.?\d*(?:[eE][+-]?\d+)?\b/g, c: 'syn-number' },
    { r: /^[\w][\w.-]*(?=\s*=)/gm, c: 'syn-key' },
    { r: /[+\-*/%=<>!&|^~]/g, c: 'syn-operator' },
  ],
  ini: [
    { r: /;.*$|#.*$/gm, c: 'syn-comment' },
    { r: /^\[[^\]]+\]/gm, c: 'syn-section' },
    { r: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, c: 'syn-string' },
    { r: /\b(?:on|off|true|false|yes|no)\b/gi, c: 'syn-keyword' },
    { r: /\b\d+\.?\d*\b/g, c: 'syn-number' },
    { r: /^[\w][\w.-]*(?=\s*=)/gm, c: 'syn-key' },
    { r: /=/g, c: 'syn-operator' },
  ],
  dockerfile: [
    { r: /#.*$/gm, c: 'syn-comment' },
    { r: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, c: 'syn-string' },
    { r: /\b(?:FROM|RUN|COPY|ADD|CMD|ENTRYPOINT|ENV|ARG|EXPOSE|WORKDIR|USER|LABEL|VOLUME|ONBUILD|STOPSIGNAL|HEALTHCHECK|SHELL|AS)\b/g, c: 'syn-keyword' },
    { r: /\\\n/g, c: 'syn-operator' },
    { r: /\b\d+\b/g, c: 'syn-number' },
  ],
  gitignore: [
    { r: /#.*$/gm, c: 'syn-comment' },
    { r: /\*\.\w+/g, c: 'syn-string' },
    { r: /\*\*/g, c: 'syn-variable' },
    { r: /\!/g, c: 'syn-keyword' },
    { r: /\/$/g, c: 'syn-property' },
  ],
  markdown: [
    { r: /^#{1,6}\s+.+$/gm, c: 'syn-heading' },
    { r: /"""[\s\S]*?"""|'''[\s\S]*?'''/g, c: 'syn-string' },
    { r: /`[^`]+`/g, c: 'syn-string' },
    { r: /\*\*[^*]+\*\*|__[^_]+__/g, c: 'syn-keyword' },
    { r: /\*[^*]+\*|_[^_]+_/g, c: 'syn-property' },
    { r: /\[([^\]]+)\]\(([^)]+)\)/g, c: 'syn-func' },
    { r: /^[>\-*+]\s+/gm, c: 'syn-operator' },
    { r: /^---$/gm, c: 'syn-operator' },
    { r: /!\[/g, c: 'syn-builtin' },
  ],
  csv: [
    { r: /^([^\n,]+)/gm, c: 'syn-key' },
  ],
  cron: [
    { r: /#.*$/gm, c: 'syn-comment' },
    { r: /\b\d+\b/g, c: 'syn-number' },
    { r: /\*/g, c: 'syn-variable' },
    { r: /\/\d+/g, c: 'syn-number' },
  ],
  regex: [
    { r: /\\.?(?=\S)/g, c: 'syn-keyword' },
    { r: /\[(?:[^\]\\]|\\.)*\]/g, c: 'syn-string' },
    { r: /\(\?[:<!=]/g, c: 'syn-builtin' },
    { r: /[+*?]{1,2}/g, c: 'syn-operator' },
    { r: /\{(?:\d+(?:,\d*)?)\}/g, c: 'syn-number' },
    { r: /\||\^|\$/g, c: 'syn-property' },
  ],
  openapi: null,
};

SYNTAX_RULES.xml = SYNTAX_RULES.html;
SYNTAX_RULES.svg = SYNTAX_RULES.html;
SYNTAX_RULES.openapi = SYNTAX_RULES.yaml;

function highlightCode(code, lang) {
  const l = (lang || '').toLowerCase();
  const rules = SYNTAX_RULES[l];
  if (!rules) return esc(code);

  const placeholders = new Map();
  let counter = 0;
  let result = code;

  for (const rule of rules) {
    result = result.replace(rule.r, match => {
      const id = `\x00\x01p${counter++}\x01\x00`;
      placeholders.set(id, `<span class="${rule.c}">${esc(match)}</span>`);
      return id;
    });
  }

  result = esc(result);

  for (const [id, html] of placeholders) {
    result = result.replace(id, () => html);
  }

  return result;
}

function getLanguageName(lang) {
  const map = {
    javascript: 'JavaScript', typescript: 'TypeScript', python: 'Python',
    php: 'PHP', bash: 'Bash', powershell: 'PowerShell', html: 'HTML',
    xml: 'XML', svg: 'SVG', css: 'CSS', json: 'JSON', yaml: 'YAML',
    sql: 'SQL', toml: 'TOML', ini: 'INI', dockerfile: 'Dockerfile',
    gitignore: '.gitignore', markdown: 'Markdown', csv: 'CSV',
    openapi: 'OpenAPI', text: 'Text', color: 'Color', diff: 'Diff',
    ascii: 'ASCII', unicode: 'Unicode', regex: 'Regex', cron: 'Cron',
  };
  return map[lang] || lang || 'Code';
}

function createHighlightedEditor(config) {
  const {
    container, code = '', lang = 'text',
    onInput, onSave, slug = 'default'
  } = config;

  const lines = (code || '').split('\n');
  const lineCount = lines.length;

  container.innerHTML = `
    <div class="pg-editor-wrapper" id="pg-editor-wrapper">
      <div class="pg-editor-line-numbers" id="pg-line-numbers">
        ${Array.from({ length: lineCount }, (_, i) => `<div class="pg-editor-line-num">${i + 1}</div>`).join('')}
      </div>
      <div class="pg-editor-highlight-wrap">
        <pre class="pg-editor-highlight" id="pg-editor-highlight" aria-hidden="true"><code id="pg-highlight-code">${highlightCode(code || '', lang)}</code></pre>
        <textarea class="pg-editor-textarea" id="pg-editor" spellcheck="false" placeholder="Escribe tu codigo aqui...">${esc(code || '')}</textarea>
      </div>
    </div>
  `;

  const textarea = container.querySelector('#pg-editor');
  const highlight = container.querySelector('#pg-highlight-code');
  const lineNumbers = container.querySelector('#pg-line-numbers');
  const highlightPre = container.querySelector('#pg-editor-highlight');

  function syncScroll() {
    highlightPre.scrollTop = textarea.scrollTop;
    highlightPre.scrollLeft = textarea.scrollLeft;
    lineNumbers.scrollTop = textarea.scrollTop;
  }

  function updateLineNumbers() {
    const count = textarea.value.split('\n').length;
    const current = lineNumbers.children.length;
    if (count !== current) {
      const fragment = document.createDocumentFragment();
      if (count > current) {
        for (let i = current; i < count; i++) {
          const div = document.createElement('div');
          div.className = 'pg-editor-line-num';
          div.textContent = i + 1;
          fragment.appendChild(div);
        }
        lineNumbers.appendChild(fragment);
      } else {
        while (lineNumbers.children.length > count) {
          lineNumbers.removeChild(lineNumbers.lastChild);
        }
      }
    }
  }

  function updateHighlight() {
    highlight.innerHTML = highlightCode(textarea.value, lang);
    updateLineNumbers();
  }

  textarea.addEventListener('input', () => {
    updateHighlight();
    if (onInput) onInput(textarea.value);
  });
  textarea.addEventListener('scroll', syncScroll);

  syncScroll();

  return {
    getValue: () => textarea.value,
    setValue: (v) => { textarea.value = v; updateHighlight(); syncScroll(); },
    setLanguage: (l) => { updateHighlight(); },
    focus: () => textarea.focus(),
    textarea,
  };
}

export { highlightCode, getLanguageName, createHighlightedEditor };
