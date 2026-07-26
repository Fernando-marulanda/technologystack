/** dockerfile-generator.js */
export function init() {
  const baseImages = [
    { value: 'node', label: 'Node.js', default: 'node:20-alpine' },
    { value: 'python', label: 'Python', default: 'python:3.12-slim' },
    { value: 'java', label: 'Java', default: 'eclipse-temurin:21-jdk-alpine' },
    { value: 'go', label: 'Go', default: 'golang:1.22-alpine' },
    { value: 'nginx', label: 'Nginx', default: 'nginx:alpine' },
    { value: 'alpine', label: 'Alpine', default: 'alpine:3.19' },
    { value: 'ruby', label: 'Ruby', default: 'ruby:3.3-alpine' },
    { value: 'php', label: 'PHP', default: 'php:8.3-cli-alpine' },
    { value: 'rust', label: 'Rust', default: 'rust:1.77-alpine' },
    { value: 'dotnet', label: '.NET', default: 'mcr.microsoft.com/dotnet/sdk:8.0-alpine' }
  ];

  const stepTypes = [
    { value: 'WORKDIR', label: 'WORKDIR', placeholder: '/app' },
    { value: 'COPY', label: 'COPY', placeholder: 'package.json ./' },
    { value: 'RUN', label: 'RUN', placeholder: 'npm install' },
    { value: 'ENV', label: 'ENV', placeholder: 'NODE_ENV=production' },
    { value: 'EXPOSE', label: 'EXPOSE', placeholder: '3000' },
    { value: 'CMD', label: 'CMD', placeholder: '["npm", "start"]' },
    { value: 'ENTRYPOINT', label: 'ENTRYPOINT', placeholder: '["node"]' },
    { value: 'ARG', label: 'ARG', placeholder: 'NODE_VERSION=20' },
    { value: 'USER', label: 'USER', placeholder: 'node' },
    { value: 'LABEL', label: 'LABEL', placeholder: 'version="1.0"' },
    { value: 'VOLUME', label: 'VOLUME', placeholder: '/data' },
    { value: 'HEALTHCHECK', label: 'HEALTHCHECK', placeholder: 'CMD curl -f http://localhost:3000/health || exit 1' }
  ];

  let steps = [];
  let stepIdCounter = 0;
  let selectedBase = 'node';

  document.getElementById('tool-app').innerHTML = `
    <header class="mb-8"><h1 class="text-gradient">Dockerfile Generator</h1><p>Genera Dockerfiles optimizados para tu proyecto.</p></header>
    <div class="glass-panel p-6 max-w-4xl mx-auto">
      <div class="grid gap-4 lg:grid-cols-2 mb-6">
        <div class="form-group">
          <label class="form-label">Imagen Base</label>
          <select id="df-base" class="form-control" onchange="dfBaseChanged()">
            ${baseImages.map(b => `<option value="${b.value}" ${b.value === 'node' ? 'selected' : ''}>${b.label}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Tag de Imagen</label>
          <input id="df-tag" class="form-control" value="node:20-alpine" placeholder="imagen:tag">
        </div>
      </div>

      <div class="flex gap-3 mb-4">
        <button class="btn btn-primary btn-sm" onclick="dfAddStep()">+ Agregar Paso</button>
        <button class="btn btn-outline btn-sm" onclick="dfAddMultiStage()">Multi-Stage Build</button>
        <button class="btn btn-outline btn-sm" onclick="dfAddBestPractices()">Mejores Prácticas</button>
      </div>

      <div id="df-steps" class="mb-6"></div>

      <div class="flex gap-3 mb-4">
        <button class="btn btn-primary" onclick="dfGenerate()">Generar Dockerfile</button>
        <button class="btn btn-secondary" onclick="dfCopy()">Copiar</button>
        <button class="btn btn-outline" onclick="dfDownload()">Descargar</button>
      </div>

      <div class="code-block-wrapper">
        <div class="code-block-header">
          <span class="code-block-desc">Dockerfile Generado</span>
          <button class="code-block-btn-copy" onclick="dfCopy()">Copiar</button>
        </div>
        <pre class="code-block-pre"><code id="df-output" class="code-block-code"></code></pre>
      </div>

      <div class="mt-4 glass-panel p-4">
        <h3 class="form-label">Sugerencias .dockerignore</h3>
        <pre class="code-block-pre"><code class="code-block-code">node_modules
.git
.env
.env.local
npm-debug.log*
dist
build
__pycache__
*.pyc
.DS_Store
Thumbs.db
*.log
coverage
.nyc_output</code></pre>
      </div>
    </div>`;

  console.log('Dockerfile Generator initialized');

  window.dfBaseChanged = function() {
    const sel = document.getElementById('df-base');
    selectedBase = sel.value;
    const img = baseImages.find(b => b.value === selectedBase);
    if (img) document.getElementById('df-tag').value = img.default;
  };

  window.dfAddStep = function(type) {
    const stepType = type || 'RUN';
    const id = stepIdCounter++;
    const st = stepTypes.find(s => s.value === stepType) || stepTypes.find(s => s.value === 'RUN');
    steps.push({ id, type: st.value, value: st.placeholder });
    dfRenderSteps();
  };

  window.dfAddMultiStage = function() {
    steps = [];
    stepIdCounter = 0;
    const id1 = stepIdCounter++;
    const id2 = stepIdCounter++;
    const id3 = stepIdCounter++;
    const id4 = stepIdCounter++;
    const id5 = stepIdCounter++;
    const id6 = stepIdCounter++;
    steps = [
      { id: id1, type: 'ARG', value: 'NODE_VERSION=20' },
      { id: id2, type: 'WORKDIR', value: '/app' },
      { id: id3, type: 'COPY', value: 'package*.json ./' },
      { id: id4, type: 'RUN', value: 'npm ci --only=production' },
      { id: id5, type: 'COPY', value: '. .' },
      { id: id6, type: 'RUN', value: 'npm run build' }
    ];
    dfRenderSteps();
    dfGenerate();
  };

  window.dfAddBestPractices = function() {
    steps = [];
    stepIdCounter = 0;
    const base = baseImages.find(b => b.value === selectedBase);
    if (selectedBase === 'node') {
      steps = [
        { id: stepIdCounter++, type: 'ARG', value: 'NODE_VERSION=20' },
        { id: stepIdCounter++, type: 'WORKDIR', value: '/app' },
        { id: stepIdCounter++, type: 'COPY', value: 'package*.json ./' },
        { id: stepIdCounter++, type: 'RUN', value: 'npm ci --only=production && npm cache clean --force' },
        { id: stepIdCounter++, type: 'COPY', value: '. .' },
        { id: stepIdCounter++, type: 'USER', value: 'node' },
        { id: stepIdCounter++, type: 'EXPOSE', value: '3000' },
        { id: stepIdCounter++, type: 'CMD', value: '["node", "index.js"]' }
      ];
    } else if (selectedBase === 'python') {
      steps = [
        { id: stepIdCounter++, type: 'WORKDIR', value: '/app' },
        { id: stepIdCounter++, type: 'COPY', value: 'requirements.txt ./' },
        { id: stepIdCounter++, type: 'RUN', value: 'pip install --no-cache-dir -r requirements.txt' },
        { id: stepIdCounter++, type: 'COPY', value: '. .' },
        { id: stepIdCounter++, type: 'RUN', value: 'adduser --disabled-password --gecos "" appuser' },
        { id: stepIdCounter++, type: 'USER', value: 'appuser' },
        { id: stepIdCounter++, type: 'EXPOSE', value: '8000' },
        { id: stepIdCounter++, type: 'CMD', value: '["python", "app.py"]' }
      ];
    } else if (selectedBase === 'go') {
      steps = [
        { id: stepIdCounter++, type: 'WORKDIR', value: '/app' },
        { id: stepIdCounter++, type: 'COPY', value: 'go.mod go.sum ./' },
        { id: stepIdCounter++, type: 'RUN', value: 'go mod download' },
        { id: stepIdCounter++, type: 'COPY', value: '. .' },
        { id: stepIdCounter++, type: 'RUN', value: 'CGO_ENABLED=0 go build -o main .' },
        { id: stepIdCounter++, type: 'EXPOSE', value: '8080' },
        { id: stepIdCounter++, type: 'CMD', value: '["./main"]' }
      ];
    } else {
      steps = [
        { id: stepIdCounter++, type: 'WORKDIR', value: '/app' },
        { id: stepIdCounter++, type: 'COPY', value: '. .' },
        { id: stepIdCounter++, type: 'EXPOSE', value: '80' },
        { id: stepIdCounter++, type: 'CMD', value: '["echo", "Hello World"]' }
      ];
    }
    dfRenderSteps();
    dfGenerate();
  };

  window.dfRenderSteps = function() {
    const container = document.getElementById('df-steps');
    if (!steps.length) {
      container.innerHTML = '<p class="text-muted">No hay pasos. Haz clic en "+ Agregar Paso" para comenzar.</p>';
      return;
    }
    container.innerHTML = steps.map((step, idx) => {
      const options = stepTypes.map(s => `<option value="${s.value}" ${s.value === step.type ? 'selected' : ''}>${s.label}</option>`).join('');
      return `
        <div class="flex gap-2 items-center mb-2">
          <span class="badge" style="min-width:28px;text-align:center;">${idx + 1}</span>
          <select class="form-control" style="width:160px;flex-shrink:0;" onchange="dfUpdateStepType(${step.id}, this.value)">${options}</select>
          <input class="form-control" style="flex:1;font-family:var(--font-family-mono);font-size:13px;" value="${step.value}" placeholder="..." oninput="dfUpdateStepValue(${step.id}, this.value)">
          <button class="btn btn-sm btn-outline" style="color:var(--color-error);" onclick="dfRemoveStep(${step.id})" title="Eliminar">✕</button>
          ${idx > 0 ? `<button class="btn btn-sm btn-outline" onclick="dfMoveStep(${step.id},-1)" title="Subir">▲</button>` : '<span style="width:32px;"></span>'}
          ${idx < steps.length - 1 ? `<button class="btn btn-sm btn-outline" onclick="dfMoveStep(${step.id},1)" title="Bajar">▼</button>` : '<span style="width:32px;"></span>'}
        </div>`;
    }).join('');
  };

  window.dfUpdateStepType = function(id, val) {
    const s = steps.find(s => s.id === id);
    if (s) { s.type = val; dfGenerate(); }
  };

  window.dfUpdateStepValue = function(id, val) {
    const s = steps.find(s => s.id === id);
    if (s) { s.value = val; dfGenerate(); }
  };

  window.dfRemoveStep = function(id) {
    steps = steps.filter(s => s.id !== id);
    dfRenderSteps();
    dfGenerate();
  };

  window.dfMoveStep = function(id, dir) {
    const idx = steps.findIndex(s => s.id === id);
    if (idx < 0) return;
    const newIdx = idx + dir;
    if (newIdx < 0 || newIdx >= steps.length) return;
    [steps[idx], steps[newIdx]] = [steps[newIdx], steps[idx]];
    dfRenderSteps();
    dfGenerate();
  };

  window.dfGenerate = function() {
    const tag = document.getElementById('df-tag').value || baseImages[0].default;
    const lines = [`FROM ${tag}`];
    steps.forEach(s => {
      if (s.type === 'CMD' || s.type === 'ENTRYPOINT') {
        if (s.value.startsWith('[')) {
          lines.push(`${s.type} ${s.value}`);
        } else {
          lines.push(`${s.type} ["${s.value}"]`);
        }
      } else {
        lines.push(`${s.type} ${s.value}`);
      }
    });
    document.getElementById('df-output').textContent = lines.join('\n');
  };

  window.dfCopy = async function() {
    const text = document.getElementById('df-output').textContent;
    if (text) await navigator.clipboard.writeText(text);
  };

  window.dfDownload = function() {
    const text = document.getElementById('df-output').textContent;
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Dockerfile';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  dfRenderSteps();
  dfGenerate();
}
