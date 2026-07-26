/**
 * git-changelog.js
 * Genera changelogs formateados a partir de commits.
 */
export function init() {
  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Git Changelog</h1><p>Genera changelogs formateados a partir de commits.</p></header>
    <div class="glass-panel p-6 max-w-4xl mx-auto">
      <div class="form-group mb-4">
        <label class="form-label">Mensajes de commit (uno por línea)</label>
        <textarea id="gcl-input" class="form-control" rows="10" style="font-family:var(--font-family-mono);font-size:13px;resize:vertical;" placeholder="feat(auth): agregar login con OAuth&#10;fix(api): corregir error 500 en /users&#10;docs(readme): actualizar instrucciones&#10;chore: actualizar dependencias&#10;feat!: API v2 incompatible con v1&#10;fix(ui): corregir botón de envío">feat(auth): agregar login con OAuth
fix(api): corregir error 500 en /users
docs(readme): actualizar instrucciones
chore: actualizar dependencias
test(unit): agregar tests para UserService
perf(db): optimizar consultas SQL
feat(api)!: API v2 incompatible con v1
fix(auth): corregir token expirado
style(css): formatear estilos
refactor(utils): simplificar funciones helper</textarea>
      </div>
      <div class="flex gap-3 mb-6">
        <button class="btn btn-primary" onclick="gclParse()">Generar Changelog</button>
        <button class="btn btn-secondary" onclick="gclCopy()">Copiar</button>
        <button class="btn btn-outline" onclick="gclDownload()">Descargar .md</button>
      </div>
      <div class="code-block-wrapper">
        <div class="code-block-header">
          <span class="code-block-desc">Changelog Formateado</span>
          <button class="code-block-btn-copy" onclick="gclCopy()">Copiar</button>
        </div>
        <pre class="code-block-pre"><code id="gcl-output" class="code-block-code" style="font-size:13px;white-space:pre-wrap;"></code></pre>
      </div>
    </div>`;

  console.log('Git Changelog initialized');

  window.gclParse = function() {
    const raw = document.getElementById('gcl-input').value.trim();
    if (!raw) return;

    const lines = raw.split('\n').filter(l => l.trim());
    const groups = {
      breaking: [],
      feat: [],
      fix: [],
      perf: [],
      refactor: [],
      docs: [],
      test: [],
      style: [],
      ci: [],
      build: [],
      chore: [],
      other: []
    };

    lines.forEach(line => {
      const trimmed = line.trim();
      const isBreaking = trimmed.includes('!:');
      const match = trimmed.match(/^(\w+)(?:\(([^)]*)\))?(!)?:\s*(.+)/);

      if (!match) {
        groups.other.push(trimmed);
        return;
      }

      const [, type, scope, bang, desc] = match;
      let item = '';
      if (scope) item = `* **${scope}:** ${desc}`;
      else item = `* ${desc}`;

      if (isBreaking) groups.breaking.push(item);

      const key = type.toLowerCase();
      if (groups[key]) groups[key].push(item);
      else groups.other.push(item);
    });

    const sectionLabels = {
      breaking: '🚨 Breaking Changes',
      feat: '✨ Features',
      fix: '🐛 Bug Fixes',
      perf: '⚡ Performance',
      refactor: '♻️ Refactoring',
      docs: '📚 Documentation',
      test: '🧪 Tests',
      style: '🎨 Style',
      ci: '🔧 CI',
      build: '📦 Build',
      chore: '🔩 Chores',
      other: '📝 Other Changes'
    };

    let output = `# Changelog\n\n`;
    const date = new Date().toISOString().slice(0, 10);
    output += `## [Unreleased] - ${date}\n\n`;

    let hasContent = false;
    for (const [key, items] of Object.entries(groups)) {
      if (items.length > 0) {
        hasContent = true;
        output += `### ${sectionLabels[key]}\n\n`;
        output += items.join('\n') + '\n\n';
      }
    }

    if (!hasContent) {
      output += '_No se encontraron commits válidos._\n';
    }

    document.getElementById('gcl-output').textContent = output.trimEnd();
  };

  window.gclCopy = async function() {
    const text = document.getElementById('gcl-output').textContent;
    if (text) await navigator.clipboard.writeText(text);
  };

  window.gclDownload = function() {
    const text = document.getElementById('gcl-output').textContent;
    if (!text) return;
    const blob = new Blob([text], { type: 'text/markdown' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'CHANGELOG.md';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  gclParse();
}