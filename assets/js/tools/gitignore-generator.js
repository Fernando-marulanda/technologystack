/** gitignore-generator.js */
export function init() {
  const categories = {
    'Lenguajes': [
      { id: 'node', label: 'Node.js', entries: ['node_modules/', 'npm-debug.log*', 'yarn-debug.log*', 'yarn-error.log*', 'pnpm-debug.log*', '.npm', '.yarn-integrity', 'dist/', 'build/', '.cache/'] },
      { id: 'python', label: 'Python', entries: ['__pycache__/', '*.py[cod]', '*$py.class', '*.egg-info/', 'dist/', 'build/', '.eggs/', '*.egg', '.env', '.venv', 'env/', 'venv/', 'pip-log.txt', '.mypy_cache/', '.pytest_cache/', '.ruff_cache/'] },
      { id: 'java', label: 'Java', entries: ['*.class', '*.jar', '*.war', '*.ear', 'target/', 'build/', '.gradle/', '*.log', 'hs_err_pid*', 'replay_pid*'] },
      { id: 'go', label: 'Go', entries: ['*.exe', '*.exe~', '*.dll', '*.so', '*.dylib', '*.test', '*.out', 'vendor/', 'bin/', 'pkg/'] },
      { id: 'rust', label: 'Rust', entries: ['target/', '*.pdb', 'Cargo.lock'] },
      { id: 'php', label: 'PHP', entries: ['vendor/', 'composer.lock', '*.phar', '.phpunit.result.cache', 'phpunit.xml'] },
      { id: 'ruby', label: 'Ruby', entries: ['*.gem', '*.rbc', '/.config', '/coverage/', '/InstalledFiles', '/pkg/', '/spec/reports/', '/spec/examples.txt', '.bundle/', 'vendor/bundle/', 'Gemfile.lock'] },
      { id: 'dotnet', label: '.NET', entries: ['bin/', 'obj/', '*.user', '*.suo', '*.userosscache', '*.sln.docstates', 'packages/', '*.nupkg', '.nuget/', 'TestResults/', '*.VisualState.xml', 'StyleCopReport.xml'] },
      { id: 'c-cpp', label: 'C/C++', entries: ['*.o', '*.obj', '*.exe', '*.dll', '*.so', '*.dylib', '*.a', '*.lib', '*.out', '*.app'] },
      { id: 'swift', label: 'Swift', entries: ['*.ipa', '*.dSYM.zip', '*.dSYM', '.build/', 'Packages/', 'Package.pins', 'Package.resolved'] }
    ],
    'Frameworks Frontend': [
      { id: 'react', label: 'React (CRA)', entries: ['node_modules/', 'build/', '.env.local', '.env.development.local', '.env.test.local', '.env.production.local', 'npm-debug.log*'] },
      { id: 'vue', label: 'Vue.js', entries: ['node_modules/', 'dist/', '.env.local', '.env.*.local'] },
      { id: 'angular', label: 'Angular', entries: ['node_modules/', '.idea/', 'dist/', '.tmp/', '.sass-cache/', 'connect.lock', 'coverage/', 'libpeerconnection.log', 'typings/', '*.js.map'] },
      { id: 'nextjs', label: 'Next.js', entries: ['node_modules/', '.next/', 'out/', '.env*.local'] },
      { id: 'nuxtjs', label: 'Nuxt.js', entries: ['node_modules/', '.nuxt/', 'dist/', '.env*.local'] },
      { id: 'svelte', label: 'Svelte', entries: ['node_modules/', 'dist/', '.svelte-kit/'] },
      { id: 'tailwind', label: 'Tailwind CSS', entries: ['node_modules/', 'dist/', '.cache/'] }
    ],
    'Herramientas': [
      { id: 'webpack', label: 'Webpack', entries: ['node_modules/', 'dist/', '.cache/'] },
      { id: 'vite', label: 'Vite', entries: ['node_modules/', 'dist/', '.vite/'] },
      { id: 'typescript', label: 'TypeScript', entries: ['node_modules/', 'dist/', '*.tsbuildinfo'] },
      { id: 'eslint', label: 'ESLint', entries: ['node_modules/', '.eslintcache'] },
      { id: 'prettier', label: 'Prettier', entries: ['node_modules/'] },
      { id: 'docker', label: 'Docker', entries: ['docker-compose.override.yml'] }
    ],
    'IDEs': [
      { id: 'vscode', label: '.vscode', entries: ['.vscode/*', '!.vscode/settings.json', '!.vscode/tasks.json', '!.vscode/launch.json', '!.vscode/extensions.json'] },
      { id: 'idea', label: '.idea (JetBrains)', entries: ['.idea/', '*.iml', '*.iws', '*.ipr'] },
      { id: 'eclipse', label: 'Eclipse', entries: ['.project', '.classpath', '.settings/'] },
      { id: 'sublime', label: 'Sublime Text', entries: ['*.sublime-workspace', '*.sublime-project'] },
      { id: 'vim', label: 'Vim', entries: ['*.swp', '*.swo', '*~'] }
    ],
    'Sistema Operativo': [
      { id: 'windows', label: 'Windows', entries: ['Thumbs.db', 'Thumbs.db:encryptable', 'ehthumbs.db', 'Desktop.ini', '*.lnk'] },
      { id: 'macos', label: 'macOS', entries: ['.DS_Store', '.DS_Store?', '._*', '.Spotlight-V100', '.Trashes'] },
      { id: 'linux', label: 'Linux', entries: ['*~', '.fuse_hidden*', '.directory', '.Trash-*'] }
    ],
    'DevOps & Cloud': [
      { id: 'terraform', label: 'Terraform', entries: ['*.tfstate', '*.tfstate.backup', '*.tfvars', '.terraform/', '.terraform.lock.hcl', '*.tfplan'] },
      { id: 'kubernetes', label: 'Kubernetes', entries: ['*.kube/config'] },
      { id: 'aws', label: 'AWS', entries: ['.aws/', '*.pem'] },
      { id: 'git', label: 'Git通用', entries: ['.git/', '*.swp', '*.swo', '*~', '.env', '.env.local'] }
    ]
  };

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">.gitignore Generator</h1><p>Genera archivos .gitignore completos para tu stack.</p></header>
    <div class="glass-panel p-6 max-w-4xl mx-auto">
      <div id="gi-categories"></div>
      <div class="flex gap-3 mt-6 mb-4">
        <button class="btn btn-primary" onclick="giGenerate()">Generar .gitignore</button>
        <button class="btn btn-secondary" onclick="giCopy()">Copiar</button>
        <button class="btn btn-outline" onclick="giDownload()">Descargar</button>
      </div>
      <div class="code-block-wrapper">
        <div class="code-block-header">
          <span class="code-block-desc">.gitignore Generado</span>
          <button class="code-block-btn-copy" onclick="giCopy()">Copiar</button>
        </div>
        <pre class="code-block-pre"><code id="gi-output" class="code-block-code"></code></pre>
      </div>
    </div>`;

  console.log('Gitignore Generator initialized');

  const catContainer = document.getElementById('gi-categories');
  catContainer.innerHTML = Object.entries(categories).map(([catName, items]) => `
    <div class="mb-4">
      <h3 class="form-label mb-2">${catName}</h3>
      <div class="flex flex-wrap gap-2">
        ${items.map(item => `<label class="flex items-center gap-2" style="cursor:pointer;">
          <input type="checkbox" value="${item.id}" class="gi-check" onchange="giGenerate()">
          <span>${item.label}</span>
        </label>`).join('')}
      </div>
    </div>`).join('');

  window.giGenerate = function() {
    const checked = [...document.querySelectorAll('.gi-check:checked')].map(c => c.value);
    if (!checked.length) {
      document.getElementById('gi-output').textContent = '# Selecciona las tecnologías de arriba para generar tu .gitignore';
      return;
    }
    const allEntries = new Set();
    const sections = [];

    Object.entries(categories).forEach(([catName, items]) => {
      const selectedItems = items.filter(item => checked.includes(item.id));
      if (selectedItems.length) {
        sections.push({ name: catName, items: selectedItems });
      }
    });

    const lines = ['# ========================'];
    lines.push('# .gitignore generado por Technology Stack');
    lines.push('# ========================');
    lines.push('');

    sections.forEach(section => {
      lines.push(`# ---- ${section.name} ----`);
      section.items.forEach(item => {
        lines.push(`\n# ${item.label}`);
        item.entries.forEach(entry => {
          if (!allEntries.has(entry)) {
            allEntries.add(entry);
            lines.push(entry);
          }
        });
      });
      lines.push('');
    });

    document.getElementById('gi-output').textContent = lines.join('\n');
  };

  window.giCopy = async function() {
    const text = document.getElementById('gi-output').textContent;
    if (text) await navigator.clipboard.writeText(text);
  };

  window.giDownload = function() {
    const text = document.getElementById('gi-output').textContent;
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = '.gitignore';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  giGenerate();
}
